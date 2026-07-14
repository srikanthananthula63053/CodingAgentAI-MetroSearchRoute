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

  async searchRoute(origin: string, destination: string, mode: 'shortest' | 'fastest' = 'fastest'): Promise<RouteResult> {
    const start = origin?.trim();
    const end = destination?.trim();

    if (!start || !end) {
      throw new BadRequestException('Origin and destination are required.');
    }

    if (start === end) {
      throw new BadRequestException('Origin and destination must be different.');
    }

    const [originStation, destinationStation] = await Promise.all([
      this.prisma.station.findFirst({ where: { name: { equals: start, mode: 'insensitive' } } }),
      this.prisma.station.findFirst({ where: { name: { equals: end, mode: 'insensitive' } } }),
    ]);

    if (!originStation || !destinationStation) {
      throw new NotFoundException('One or both stations were not found.');
    }

    const connections = await this.prisma.connection.findMany({
      include: { line: true, fromStation: true, toStation: true },
    });

    const adjacency = new Map<number, Array<{ id: number; lineName: string; travelTime: number }>>();
    const addConnection = (fromStationId: number, toStationId: number, lineName: string, travelTime: number) => {
      const list = adjacency.get(fromStationId) ?? [];
      list.push({
        id: toStationId,
        lineName,
        travelTime,
      });
      adjacency.set(fromStationId, list);
    };

    for (const connection of connections) {
      addConnection(connection.fromStationId, connection.toStationId, connection.line.name, connection.travelTime ?? 0);
      addConnection(connection.toStationId, connection.fromStationId, connection.line.name, connection.travelTime ?? 0);
    }

    const queue: Array<{ stationId: number; path: number[]; lines: string[]; time: number; transfers: number }> = [
      { stationId: originStation.id, path: [originStation.id], lines: [], time: 0, transfers: 0 },
    ];

    const visited = new Set<string>();

    while (queue.length > 0) {
      queue.sort((left, right) => {
        const leftScore = mode === 'shortest' ? left.path.length : left.time + left.transfers * 6;
        const rightScore = mode === 'shortest' ? right.path.length : right.time + right.transfers * 6;
        return leftScore - rightScore;
      });

      const current = queue.shift();
      if (!current) {
        break;
      }

      const key = `${current.stationId}:${current.time}:${current.transfers}`;
      if (visited.has(key)) {
        continue;
      }
      visited.add(key);

      if (current.stationId === destinationStation.id) {
        const stationRecords = await this.prisma.station.findMany({
          where: { id: { in: current.path } },
          select: { id: true, name: true },
        });
        const stationNameMap = new Map(stationRecords.map((station) => [station.id, station.name]));
        const stationNames = current.path.map((stationId) => stationNameMap.get(stationId)).filter((name): name is string => Boolean(name));

        return {
          stations: stationNames,
          totalTravelTime: current.time,
          transferCount: current.transfers,
          lines: current.lines,
        };
      }

      for (const neighbor of adjacency.get(current.stationId) ?? []) {
        const nextPath = [...current.path, neighbor.id];
        const nextLines = current.lines.includes(neighbor.lineName) ? current.lines : [...current.lines, neighbor.lineName];
        const nextTransfers = current.lines.length > 0 && current.lines[current.lines.length - 1] !== neighbor.lineName ? current.transfers + 1 : current.transfers;
        queue.push({
          stationId: neighbor.id,
          path: nextPath,
          lines: nextLines,
          time: current.time + neighbor.travelTime,
          transfers: nextTransfers,
        });
      }
    }

    throw new NotFoundException(`No route found from ${start} to ${end}.`);
  }
}
