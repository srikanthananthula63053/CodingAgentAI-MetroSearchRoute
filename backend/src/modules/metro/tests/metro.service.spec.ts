import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/prisma.service';
import { MetroService } from '../services/metro.service';

describe('MetroService', () => {
  let service: MetroService;
  let prismaService: { station: { findFirst: jest.Mock; findMany: jest.Mock }; connection: { findMany: jest.Mock } };

  beforeEach(async () => {
    prismaService = {
      station: {
        findFirst: jest.fn(),
        findMany: jest.fn(),
      },
      connection: {
        findMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [MetroService, { provide: PrismaService, useValue: prismaService }],
    }).compile();

    service = module.get<MetroService>(MetroService);
  });

  it('finds the fastest route with one transfer', async () => {
    prismaService.station.findFirst.mockResolvedValueOnce({ id: 1, name: 'Alpha' });
    prismaService.station.findFirst.mockResolvedValueOnce({ id: 4, name: 'Zeta' });
    prismaService.connection.findMany.mockResolvedValue([
      { fromStationId: 1, toStationId: 2, line: { name: 'Blue Line' }, travelTime: 4 },
      { fromStationId: 2, toStationId: 3, line: { name: 'Red Line' }, travelTime: 3 },
      { fromStationId: 3, toStationId: 4, line: { name: 'Red Line' }, travelTime: 4 },
    ]);
    prismaService.station.findMany.mockResolvedValue([
      { id: 1, name: 'Alpha' },
      { id: 2, name: 'Beta' },
      { id: 3, name: 'Gamma' },
      { id: 4, name: 'Zeta' },
    ]);

    const result = await service.searchRoute('Alpha', 'Zeta', 'fastest');

    expect(result.totalTravelTime).toBe(11);
    expect(result.transferCount).toBe(1);
    expect(result.stations).toEqual(['Alpha', 'Beta', 'Gamma', 'Zeta']);
  });

  it('finds a route when the connection must be traversed in reverse', async () => {
    prismaService.station.findFirst.mockResolvedValueOnce({ id: 2, name: 'Kukatpally' });
    prismaService.station.findFirst.mockResolvedValueOnce({ id: 1, name: 'Miyapur' });
    prismaService.connection.findMany.mockResolvedValue([
      { fromStationId: 1, toStationId: 2, line: { name: 'Blue Line' }, travelTime: 4 },
    ]);
    prismaService.station.findMany.mockResolvedValue([{ id: 2, name: 'Kukatpally' }, { id: 1, name: 'Miyapur' }]);

    const result = await service.searchRoute('Kukatpally', 'Miyapur', 'fastest');

    expect(result.stations).toEqual(['Kukatpally', 'Miyapur']);
    expect(result.totalTravelTime).toBe(4);
    expect(result.transferCount).toBe(0);
  });
});
