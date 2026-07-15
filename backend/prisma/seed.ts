import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.routeStop.deleteMany();
  await prisma.route.deleteMany();
  await prisma.connection.deleteMany();
  await prisma.station.deleteMany();
  await prisma.line.deleteMany();

  const lines = [
    { name: 'Red Line', code: 'RED', color: '#e53935' },
    { name: 'Blue Line', code: 'BLUE', color: '#1e88e5' },
    { name: 'Green Line', code: 'GREEN', color: '#43a047' },
  ];

  const createdLines = await Promise.all(lines.map((line) => prisma.line.create({ data: line })));
  const lineMap = new Map(createdLines.map((line) => [line.code, line]));

  const stations = [
    // Red Line stations
    { name: 'LB Nagar', code: 'LBN', lineCode: 'RED' },
    { name: 'Victoria Memorial', code: 'VMC', lineCode: 'RED' },
    { name: 'Chaitanyapuri', code: 'CNP', lineCode: 'RED' },
    { name: 'Dilsukhnagar', code: 'DLK', lineCode: 'RED' },
    { name: 'Musarambagh', code: 'MSB_R', lineCode: 'RED' },
    { name: 'New Market', code: 'NMT', lineCode: 'RED' },
    { name: 'Malakpet', code: 'MLP', lineCode: 'RED' },
    { name: 'MGBS', code: 'MGBS_R', lineCode: 'RED' },
    { name: 'Osmania Medical College', code: 'OMC', lineCode: 'RED' },
    { name: 'Gandhi Bhavan', code: 'GHB', lineCode: 'RED' },
    { name: 'Nampally', code: 'NPL_R', lineCode: 'RED' },
    { name: 'Assembly', code: 'ASM_R', lineCode: 'RED' },
    { name: 'Lakdikapul', code: 'LDP_R', lineCode: 'RED' },
    { name: 'Khairatabad', code: 'KHR', lineCode: 'RED' },
    { name: 'Irrum Manzil', code: 'IRM_R', lineCode: 'RED' },
    { name: 'Punjagutta', code: 'PNJ_R', lineCode: 'RED' },
    { name: 'Ameerpet', code: 'AMP_R', lineCode: 'RED' },
    { name: 'SR Nagar', code: 'SRN', lineCode: 'RED' },
    { name: 'ESI Hospital', code: 'ESI', lineCode: 'RED' },
    { name: 'Erragadda', code: 'ERG', lineCode: 'RED' },
    { name: 'Bharat Nagar', code: 'BHN_R', lineCode: 'RED' },
    { name: 'Moosapet', code: 'MSP_R', lineCode: 'RED' },
    { name: 'Dr. B.R. Ambedkar Balanagar', code: 'BRB', lineCode: 'RED' },
    { name: 'Kukatpally', code: 'KUK_R', lineCode: 'RED' },
    { name: 'KPHB Colony', code: 'KPHB_R', lineCode: 'RED' },
    { name: 'JNTU College', code: 'JNTU_R', lineCode: 'RED' },
    { name: 'Miyapur', code: 'MYP', lineCode: 'RED' },

    // Blue Line stations
    { name: 'Nagole', code: 'NGL', lineCode: 'BLUE' },
    { name: 'Uppal', code: 'UPP_B', lineCode: 'BLUE' },
    { name: 'Stadium', code: 'STD_B', lineCode: 'BLUE' },
    { name: 'NGRI', code: 'NGRI_B', lineCode: 'BLUE' },
    { name: 'Habsiguda', code: 'HBS_B', lineCode: 'BLUE' },
    { name: 'Tarnaka', code: 'TRK_B', lineCode: 'BLUE' },
    { name: 'Mettuguda', code: 'MTG_B', lineCode: 'BLUE' },
    { name: 'Secunderabad East', code: 'SCE_B', lineCode: 'BLUE' },
    { name: 'Parade Ground', code: 'PDG_B', lineCode: 'BLUE' },
    { name: 'Paradise', code: 'PRD_B', lineCode: 'BLUE' },
    { name: 'Rasoolpura', code: 'RSP', lineCode: 'BLUE' },
    { name: 'Prakash Nagar', code: 'PKN', lineCode: 'BLUE' },
    { name: 'Begumpet', code: 'BGP', lineCode: 'BLUE' },
    { name: 'Ameerpet', code: 'AMP_B', lineCode: 'BLUE' },
    { name: 'Madhura Nagar', code: 'MDN', lineCode: 'BLUE' },
    { name: 'Yousufguda', code: 'YSG', lineCode: 'BLUE' },
    { name: 'Jubilee Hills Road No. 5', code: 'JHR5', lineCode: 'BLUE' },
    { name: 'Jubilee Hills Check Post', code: 'JHC', lineCode: 'BLUE' },
    { name: 'Peddamma Gudi', code: 'PDD', lineCode: 'BLUE' },
    { name: 'Madhapur', code: 'MDP', lineCode: 'BLUE' },
    { name: 'Durgam Cheruvu', code: 'DRC', lineCode: 'BLUE' },
    { name: 'HITEC City', code: 'HTC', lineCode: 'BLUE' },
    { name: 'Raidurg', code: 'RDG', lineCode: 'BLUE' },

    // Green Line stations
    { name: 'Parade Ground', code: 'PDG_G', lineCode: 'GREEN' },
    { name: 'Secunderabad West', code: 'SDW', lineCode: 'GREEN' },
    { name: 'Gandhi Hospital', code: 'GHD', lineCode: 'GREEN' },
    { name: 'Musheerabad', code: 'MSH', lineCode: 'GREEN' },
    { name: 'RTC X Roads', code: 'RTX', lineCode: 'GREEN' },
    { name: 'Chikkadpally', code: 'CHK', lineCode: 'GREEN' },
    { name: 'Narayanguda', code: 'NYD', lineCode: 'GREEN' },
    { name: 'Sultan Bazar', code: 'STB', lineCode: 'GREEN' },
    { name: 'MGBS', code: 'MGBS_G', lineCode: 'GREEN' },
  ];

  const createdStations = await Promise.all(
    stations.map((station) => {
      const line = lineMap.get(station.lineCode);
      if (!line) {
        throw new Error(`Missing line mapping for ${station.lineCode}`);
      }

      return prisma.station.create({
        data: {
          name: station.name,
          code: station.code,
          lineId: line.id,
        },
      });
    }),
  );

  const stationMap = new Map(createdStations.map((station) => [station.code, station]));

  const connections: Array<[string, string, string, number, boolean?]> = [
    // Red Line connections
    ['LBN', 'VMC', 'RED', 3],
    ['VMC', 'CNP', 'RED', 3],
    ['CNP', 'DLK', 'RED', 3],
    ['DLK', 'MSB_R', 'RED', 3],
    ['MSB_R', 'NMT', 'RED', 3],
    ['NMT', 'MLP', 'RED', 3],
    ['MLP', 'MGBS_R', 'RED', 3],
    ['MGBS_R', 'OMC', 'RED', 3],
    ['OMC', 'GHB', 'RED', 3],
    ['GHB', 'NPL_R', 'RED', 3],
    ['NPL_R', 'ASM_R', 'RED', 3],
    ['ASM_R', 'LDP_R', 'RED', 3],
    ['LDP_R', 'KHR', 'RED', 3],
    ['KHR', 'IRM_R', 'RED', 3],
    ['IRM_R', 'PNJ_R', 'RED', 3],
    ['PNJ_R', 'AMP_R', 'RED', 3],
    ['AMP_R', 'SRN', 'RED', 3],
    ['SRN', 'ESI', 'RED', 3],
    ['ESI', 'ERG', 'RED', 3],
    ['ERG', 'BHN_R', 'RED', 3],
    ['BHN_R', 'MSP_R', 'RED', 3],
    ['MSP_R', 'BRB', 'RED', 3],
    ['BRB', 'KUK_R', 'RED', 3],
    ['KUK_R', 'KPHB_R', 'RED', 3],
    ['KPHB_R', 'JNTU_R', 'RED', 3],
    ['JNTU_R', 'MYP', 'RED', 3],

    // Blue Line connections
    ['NGL', 'UPP_B', 'BLUE', 3],
    ['UPP_B', 'STD_B', 'BLUE', 3],
    ['STD_B', 'NGRI_B', 'BLUE', 3],
    ['NGRI_B', 'HBS_B', 'BLUE', 3],
    ['HBS_B', 'TRK_B', 'BLUE', 3],
    ['TRK_B', 'MTG_B', 'BLUE', 3],
    ['MTG_B', 'SCE_B', 'BLUE', 3],
    ['SCE_B', 'PDG_B', 'BLUE', 3],
    ['PDG_B', 'PRD_B', 'BLUE', 3],
    ['PRD_B', 'RSP', 'BLUE', 3],
    ['RSP', 'PKN', 'BLUE', 3],
    ['PKN', 'BGP', 'BLUE', 3],
    ['BGP', 'AMP_B', 'BLUE', 3],
    ['AMP_B', 'MDN', 'BLUE', 3],
    ['MDN', 'YSG', 'BLUE', 3],
    ['YSG', 'JHR5', 'BLUE', 3],
    ['JHR5', 'JHC', 'BLUE', 3],
    ['JHC', 'PDD', 'BLUE', 3],
    ['PDD', 'MDP', 'BLUE', 3],
    ['MDP', 'DRC', 'BLUE', 3],
    ['DRC', 'HTC', 'BLUE', 3],
    ['HTC', 'RDG', 'BLUE', 3],

    // Green Line connections
    ['PDG_G', 'SDW', 'GREEN', 3],
    ['SDW', 'GHD', 'GREEN', 3],
    ['GHD', 'MSH', 'GREEN', 3],
    ['MSH', 'RTX', 'GREEN', 3],
    ['RTX', 'CHK', 'GREEN', 3],
    ['CHK', 'NYD', 'GREEN', 3],
    ['NYD', 'STB', 'GREEN', 3],
    ['STB', 'MGBS_G', 'GREEN', 3],

    // Interchanges
    ['AMP_R', 'AMP_B', 'BLUE', 2, true],
    ['AMP_B', 'AMP_R', 'RED', 2, true],
    ['PDG_B', 'PDG_G', 'GREEN', 2, true],
    ['PDG_G', 'PDG_B', 'BLUE', 2, true],
    ['MGBS_R', 'MGBS_G', 'GREEN', 2, true],
    ['MGBS_G', 'MGBS_R', 'RED', 2, true],
  ];

  for (const [fromCode, toCode, lineCode, travelTime, isTransfer] of connections) {
    const fromStation = stationMap.get(fromCode);
    const toStation = stationMap.get(toCode);
    if (!fromStation || !toStation) {
      continue;
    }

    const line = lineMap.get(lineCode);
    if (!line) {
      throw new Error(`Missing line mapping for ${lineCode}`);
    }

    await prisma.connection.create({
      data: {
        fromStationId: fromStation.id,
        toStationId: toStation.id,
        lineId: line.id,
        travelTime,
        isTransfer: Boolean(isTransfer),
      },
    });
  }

  const routes = [
    {
      originCode: 'LBN',
      destinationCode: 'MYP',
      stationCodes: [
        'LBN',
        'VMC',
        'CNP',
        'DLK',
        'MSB_R',
        'NMT',
        'MLP',
        'MGBS_R',
        'OMC',
        'GHB',
        'NPL_R',
        'ASM_R',
        'LDP_R',
        'KHR',
        'IRM_R',
        'PNJ_R',
        'AMP_R',
        'SRN',
        'ESI',
        'ERG',
        'BHN_R',
        'MSP_R',
        'BRB',
        'KUK_R',
        'KPHB_R',
        'JNTU_R',
        'MYP',
      ],
      summary: 'LB Nagar → Victoria Memorial → Chaitanyapuri → Dilsukhnagar → Musarambagh → New Market → Malakpet → MGBS → Osmania Medical College → Gandhi Bhavan → Nampally → Assembly → Lakdikapul → Khairatabad → Irrum Manzil → Punjagutta → Ameerpet → SR Nagar → ESI Hospital → Erragadda → Bharat Nagar → Moosapet → Dr. B.R. Ambedkar Balanagar → Kukatpally → KPHB Colony → JNTU College → Miyapur',
      totalTravelTime: 78,
      transferCount: 0,
    },
    {
      originCode: 'NGL',
      destinationCode: 'RDG',
      stationCodes: [
        'NGL',
        'UPP_B',
        'STD_B',
        'NGRI_B',
        'HBS_B',
        'TRK_B',
        'MTG_B',
        'SCE_B',
        'PDG_B',
        'PRD_B',
        'RSP',
        'PKN',
        'BGP',
        'AMP_B',
        'MDN',
        'YSG',
        'JHR5',
        'JHC',
        'PDD',
        'MDP',
        'DRC',
        'HTC',
        'RDG',
      ],
      summary: 'Nagole → Uppal → Stadium → NGRI → Habsiguda → Tarnaka → Mettuguda → Secunderabad East → Parade Ground → Paradise → Rasoolpura → Prakash Nagar → Begumpet → Ameerpet → Madhura Nagar → Yousufguda → Jubilee Hills Road No. 5 → Jubilee Hills Check Post → Peddamma Gudi → Madhapur → Durgam Cheruvu → HITEC City → Raidurg',
      totalTravelTime: 69,
      transferCount: 0,
    },
    {
      originCode: 'PDG_G',
      destinationCode: 'MGBS_G',
      stationCodes: ['PDG_G', 'SDW', 'GHD', 'MSH', 'RTX', 'CHK', 'NYD', 'STB', 'MGBS_G'],
      summary: 'Parade Ground → Secunderabad West → Gandhi Hospital → Musheerabad → RTC X Roads → Chikkadpally → Narayanguda → Sultan Bazar → MGBS',
      totalTravelTime: 24,
      transferCount: 0,
    },
  ];

  for (const route of routes) {
    const originStation = stationMap.get(route.originCode);
    const destinationStation = stationMap.get(route.destinationCode);
    if (!originStation || !destinationStation) {
      throw new Error(`Missing route origin or destination station for ${route.originCode} -> ${route.destinationCode}`);
    }

    const createdRoute = await prisma.route.create({
      data: {
        originStationId: originStation.id,
        destinationStationId: destinationStation.id,
        pathSummary: route.summary,
        totalTravelTime: route.totalTravelTime,
        transferCount: route.transferCount,
      },
    });

    await Promise.all(
      route.stationCodes.map((stationCode, index) => {
        const station = stationMap.get(stationCode);
        if (!station) {
          throw new Error(`Missing station for route stop ${stationCode}`);
        }

        return prisma.routeStop.create({
          data: {
            routeId: createdRoute.id,
            stationId: station.id,
            sequence: index + 1,
            lineId: station.lineId,
          },
        });
      }),
    );
  }

  console.log('Hyderabad Metro seed completed.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
