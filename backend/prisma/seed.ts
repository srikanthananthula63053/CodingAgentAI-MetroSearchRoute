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
    { name: 'Miyapur', code: 'MYP', lineCode: 'BLUE', latitude: 17.4931, longitude: 78.3522 },
    { name: 'JNTU College', code: 'JNTU', lineCode: 'BLUE', latitude: 17.4868, longitude: 78.39 },
    { name: 'KPHB Colony', code: 'KPHB', lineCode: 'BLUE', latitude: 17.4801, longitude: 78.3983 },
    { name: 'Kukatpally', code: 'KUK', lineCode: 'BLUE', latitude: 17.484, longitude: 78.4128 },
    { name: 'Bharat Nagar', code: 'BHN', lineCode: 'BLUE', latitude: 17.4874, longitude: 78.4279 },
    { name: 'Moosapet', code: 'MSP', lineCode: 'BLUE', latitude: 17.4906, longitude: 78.441 },
    { name: 'Ameerpet', code: 'AMP', lineCode: 'BLUE', latitude: 17.4375, longitude: 78.448 },
    { name: 'Punjagutta', code: 'PNJ', lineCode: 'BLUE', latitude: 17.4279, longitude: 78.4503 },
    { name: 'Irrum Manzil', code: 'IRM', lineCode: 'BLUE', latitude: 17.4207, longitude: 78.4441 },
    { name: 'Lakdikapul', code: 'LDP', lineCode: 'BLUE', latitude: 17.4062, longitude: 78.4673 },
    { name: 'Assembly', code: 'ASM', lineCode: 'BLUE', latitude: 17.4038, longitude: 78.4678 },
    { name: 'Nampally', code: 'NPL', lineCode: 'BLUE', latitude: 17.3877, longitude: 78.4677 },
    { name: 'MG Bus Station', code: 'MGB', lineCode: 'BLUE', latitude: 17.3801, longitude: 78.4869 },
    { name: 'Paradise', code: 'PRD', lineCode: 'BLUE', latitude: 17.3726, longitude: 78.531 },
    { name: 'Secunderabad', code: 'SBD', lineCode: 'BLUE', latitude: 17.4392, longitude: 78.4986 },
    { name: 'Parade Ground', code: 'PDG', lineCode: 'BLUE', latitude: 17.4419, longitude: 78.4784 },
    { name: 'Nagole', code: 'NGL', lineCode: 'RED', latitude: 17.3674, longitude: 78.5578 },
    { name: 'Uppal', code: 'UPP', lineCode: 'RED', latitude: 17.4029, longitude: 78.5618 },
    { name: 'Stadium', code: 'STD', lineCode: 'RED', latitude: 17.4134, longitude: 78.469 },
    { name: 'NGRI', code: 'NGRI', lineCode: 'RED', latitude: 17.4075, longitude: 78.3918 },
    { name: 'Habsiguda', code: 'HBS', lineCode: 'RED', latitude: 17.4456, longitude: 78.5608 },
    { name: 'Tarnaka', code: 'TRK', lineCode: 'RED', latitude: 17.4301, longitude: 78.5383 },
    { name: 'Mettuguda', code: 'MTG', lineCode: 'RED', latitude: 17.4282, longitude: 78.5231 },
    { name: 'Secunderabad East', code: 'SCE', lineCode: 'RED', latitude: 17.438, longitude: 78.5057 },
    { name: 'MGBS', code: 'MGBS', lineCode: 'RED', latitude: 17.3801, longitude: 78.4869 },
    { name: 'JBS Parade Ground', code: 'JBS', lineCode: 'GREEN', latitude: 17.3841, longitude: 78.4864 },
    { name: 'Falaknuma', code: 'FLK', lineCode: 'GREEN', latitude: 17.3828, longitude: 78.468 },
    { name: 'Chandrayangutta', code: 'CHG', lineCode: 'GREEN', latitude: 17.3735, longitude: 78.4704 },
    { name: 'Shalibanda', code: 'SLB', lineCode: 'GREEN', latitude: 17.3646, longitude: 78.4733 },
    { name: 'Charminar', code: 'CRM', lineCode: 'GREEN', latitude: 17.3613, longitude: 78.4746 },
    { name: 'Shadan College', code: 'SDC', lineCode: 'GREEN', latitude: 17.3581, longitude: 78.5025 },
    { name: 'Mahatma Gandhi Road', code: 'MGR', lineCode: 'GREEN', latitude: 17.3582, longitude: 78.5223 },
    { name: 'Raidurg', code: 'RDG', lineCode: 'GREEN', latitude: 17.4344, longitude: 77.5796 },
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
          latitude: station.latitude,
          longitude: station.longitude,
          lineId: line.id,
        },
      });
    }),
  );

  const stationMap = new Map(createdStations.map((station) => [station.code, station]));

  const connections: Array<[string, string, string, number]> = [
    ['MYP', 'JNTU', 'BLUE', 4],
    ['JNTU', 'KPHB', 'BLUE', 3],
    ['KPHB', 'KUK', 'BLUE', 3],
    ['KUK', 'BHN', 'BLUE', 3],
    ['BHN', 'MSP', 'BLUE', 4],
    ['MSP', 'AMP', 'BLUE', 5],
    ['AMP', 'PNJ', 'BLUE', 4],
    ['PNJ', 'IRM', 'BLUE', 3],
    ['IRM', 'LDP', 'BLUE', 4],
    ['LDP', 'ASM', 'BLUE', 3],
    ['ASM', 'NPL', 'BLUE', 3],
    ['NPL', 'MGB', 'BLUE', 4],
    ['MGB', 'PRD', 'BLUE', 3],
    ['NGL', 'UPP', 'RED', 4],
    ['UPP', 'HBS', 'RED', 3],
    ['HBS', 'TRK', 'RED', 4],
    ['TRK', 'MTG', 'RED', 3],
    ['MTG', 'SCE', 'RED', 4],
    ['SCE', 'MGBS', 'RED', 3],
    ['MGBS', 'JBS', 'GREEN', 4],
    ['JBS', 'FLK', 'GREEN', 4],
    ['FLK', 'CHG', 'GREEN', 3],
    ['CHG', 'SLB', 'GREEN', 3],
    ['SLB', 'CRM', 'GREEN', 3],
    ['CRM', 'SDC', 'GREEN', 4],
    ['SDC', 'MGR', 'GREEN', 4],
    ['MGR', 'RDG', 'GREEN', 4],
    ['AMP', 'STD', 'RED', 2],
    ['STD', 'NPL', 'BLUE', 2],
    ['MGB', 'JBS', 'GREEN', 2],
    ['PDG', 'MGB', 'BLUE', 2],
  ];

  for (const [fromCode, toCode, lineCode, travelTime] of connections) {
    const fromStation = stationMap.get(fromCode);
    const toStation = stationMap.get(toCode);
    if (!fromStation || !toStation) {
      continue;
    }

    const line = lineMap.get(lineCode) ?? lineMap.get('BLUE');
    if (!line) {
      continue;
    }

    await prisma.connection.create({
      data: {
        fromStationId: fromStation.id,
        toStationId: toStation.id,
        lineId: line.id,
        travelTime,
        isTransfer: lineCode !== 'BLUE' && lineCode !== 'RED' && lineCode !== 'GREEN',
      },
    });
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
