import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/prisma.service';
import { MetroService } from '../services/metro.service';

describe('MetroService', () => {
  let service: MetroService;
  let prismaService: { station: { findMany: jest.Mock }; connection: { findMany: jest.Mock } };

  beforeEach(async () => {
    prismaService = {
      station: {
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

  it('returns the correct Red Line route from LB Nagar to Miyapur', async () => {
    prismaService.station.findMany
      .mockResolvedValueOnce([{ id: 1, name: 'LB Nagar' }])
      .mockResolvedValueOnce([{ id: 27, name: 'Miyapur' }])
      .mockResolvedValueOnce([
        { id: 1, name: 'LB Nagar' },
        { id: 2, name: 'Victoria Memorial' },
        { id: 3, name: 'Chaitanyapuri' },
        { id: 4, name: 'Dilsukhnagar' },
        { id: 5, name: 'Musarambagh' },
        { id: 6, name: 'New Market' },
        { id: 7, name: 'Malakpet' },
        { id: 8, name: 'MGBS' },
        { id: 9, name: 'Osmania Medical College' },
        { id: 10, name: 'Gandhi Bhavan' },
        { id: 11, name: 'Nampally' },
        { id: 12, name: 'Assembly' },
        { id: 13, name: 'Lakdikapul' },
        { id: 14, name: 'Khairatabad' },
        { id: 15, name: 'Irrum Manzil' },
        { id: 16, name: 'Punjagutta' },
        { id: 17, name: 'Ameerpet' },
        { id: 18, name: 'SR Nagar' },
        { id: 19, name: 'ESI Hospital' },
        { id: 20, name: 'Erragadda' },
        { id: 21, name: 'Bharat Nagar' },
        { id: 22, name: 'Moosapet' },
        { id: 23, name: 'Dr. B.R. Ambedkar Balanagar' },
        { id: 24, name: 'Kukatpally' },
        { id: 25, name: 'KPHB Colony' },
        { id: 26, name: 'JNTU College' },
        { id: 27, name: 'Miyapur' },
      ]);

    prismaService.connection.findMany.mockResolvedValue(
      Array.from({ length: 26 }, (_, index) => ({
        fromStationId: index + 1,
        toStationId: index + 2,
        line: { name: 'Red Line' },
        travelTime: 3,
      })),
    );

    const result = await service.searchRoute('LB Nagar', 'Miyapur', 'shortest');

    expect(result.stations).toEqual([
      'LB Nagar',
      'Victoria Memorial',
      'Chaitanyapuri',
      'Dilsukhnagar',
      'Musarambagh',
      'New Market',
      'Malakpet',
      'MGBS',
      'Osmania Medical College',
      'Gandhi Bhavan',
      'Nampally',
      'Assembly',
      'Lakdikapul',
      'Khairatabad',
      'Irrum Manzil',
      'Punjagutta',
      'Ameerpet',
      'SR Nagar',
      'ESI Hospital',
      'Erragadda',
      'Bharat Nagar',
      'Moosapet',
      'Dr. B.R. Ambedkar Balanagar',
      'Kukatpally',
      'KPHB Colony',
      'JNTU College',
      'Miyapur',
    ]);
    expect(result.totalTravelTime).toBe(78);
    expect(result.transferCount).toBe(0);
    expect(result.lines).toEqual(['Red Line']);
  });
});
