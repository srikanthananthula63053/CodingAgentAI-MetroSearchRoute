import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma.service';

export interface RouteResult {
  stations: string[];
  totalTravelTime: number;
  transferCount: number;
  lines: string[];
}

@Injectable()
export class MetroService {
  constructor(private readonly prisma: PrismaService) {}

  private async fetchStationsByName(name: string) {
    return this.prisma.station.findMany({
      where: { name: { equals: name, mode: 'insensitive' } },
      select: { id: true, name: true },
    });
  }

  private collapseDuplicateStationNames(names: string[]) {
    return names.filter((name, index) => index === 0 || name !== names[index - 1]);
  }

  private calculateScore(state: { path: number[]; time: number; transfers: number }, mode: 'shortest' | 'fastest') {
    return mode === 'shortest' ? state.path.length : state.time + state.transfers * 6;
  }

  async searchRoute(origin: string, destination: string, mode: 'shortest' | 'fastest' = 'fastest'): Promise<RouteResult> {
    const start = origin?.trim();
    const end = destination?.trim();

    if (!start || !end) {
      throw new BadRequestException('Origin and destination are required.');
    }

    if (start === end) {
      throw new BadRequestException('Origin and destination must be different.');
    }

    const [originStations, destinationStations] = await Promise.all([
      this.fetchStationsByName(start),
      this.fetchStationsByName(end),
    ]);

    if (originStations.length === 0 || destinationStations.length === 0) {
      throw new NotFoundException('One or both stations were not found.');
    }

    const connections = await this.prisma.connection.findMany({ include: { line: true } });

    const adjacency = new Map<number, Array<{ id: number; lineName: string; travelTime: number }>>();
    for (const connection of connections) {
      const forward = adjacency.get(connection.fromStationId) ?? [];
      forward.push({ id: connection.toStationId, lineName: connection.line.name, travelTime: connection.travelTime ?? 0 });
      adjacency.set(connection.fromStationId, forward);

      const backward = adjacency.get(connection.toStationId) ?? [];
      backward.push({ id: connection.fromStationId, lineName: connection.line.name, travelTime: connection.travelTime ?? 0 });
      adjacency.set(connection.toStationId, backward);
    }

    const findRoute = async (startId: number, endId: number) => {
      const queue: Array<{ stationId: number; path: number[]; lines: string[]; time: number; transfers: number }> = [
        { stationId: startId, path: [startId], lines: [], time: 0, transfers: 0 },
      ];
      const visited = new Set<string>();

      while (queue.length > 0) {
        queue.sort((left, right) => this.calculateScore(left, mode) - this.calculateScore(right, mode));
        const current = queue.shift();
        if (!current) break;

        const key = `${current.stationId}:${current.time}:${current.transfers}`;
        if (visited.has(key)) continue;
        visited.add(key);

        if (current.stationId === endId) {
          const stationRecords = await this.prisma.station.findMany({
            where: { id: { in: current.path } },
            select: { id: true, name: true },
          });
          const stationNameMap = new Map(stationRecords.map((record) => [record.id, record.name]));
          const stations = current.path.map((stationId) => stationNameMap.get(stationId)).filter((name): name is string => Boolean(name));
          return {
            stations: this.collapseDuplicateStationNames(stations),
            totalTravelTime: current.time,
            transferCount: current.transfers,
            lines: current.lines,
          } as RouteResult;
        }

        for (const neighbor of adjacency.get(current.stationId) ?? []) {
          const nextLines = current.lines.includes(neighbor.lineName) ? current.lines : [...current.lines, neighbor.lineName];
          const nextTransfers = current.lines.length > 0 && current.lines[current.lines.length - 1] !== neighbor.lineName ? current.transfers + 1 : current.transfers;
          queue.push({
            stationId: neighbor.id,
            path: [...current.path, neighbor.id],
            lines: nextLines,
            time: current.time + neighbor.travelTime,
            transfers: nextTransfers,
          });
        }
      }

      return null;
    };

    let bestRoute: RouteResult | null = null;
    let bestScore = Number.POSITIVE_INFINITY;

    for (const originStation of originStations) {
      for (const destinationStation of destinationStations) {
        const route = await findRoute(originStation.id, destinationStation.id);
        if (!route) {
          continue;
        }

        const score = mode === 'shortest' ? route.stations.length : route.totalTravelTime + route.transferCount * 6;
        if (score < bestScore) {
          bestScore = score;
          bestRoute = route;
        }
      }
    }

    if (!bestRoute) {
      throw new NotFoundException(`No route found from ${start} to ${end}.`);
    }

    return bestRoute;
  }
}
