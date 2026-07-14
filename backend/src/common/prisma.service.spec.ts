import { buildDatabaseUrl } from './prisma.service';

describe('buildDatabaseUrl', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('uses DATABASE_URL when it is provided', () => {
    process.env.DATABASE_URL = 'postgresql://metro:metro123@localhost:5438/metrodb?schema=public';

    expect(buildDatabaseUrl()).toBe('postgresql://metro:metro123@localhost:5438/metrodb?schema=public');
  });

  it('builds a URL from database host settings when DATABASE_URL is absent', () => {
    delete process.env.DATABASE_URL;
    process.env.DATABASE_HOST = 'postgres';
    process.env.DATABASE_PORT = '5432';
    process.env.DATABASE_USERNAME = 'metro';
    process.env.DATABASE_PASSWORD = 'metro123';
    process.env.DATABASE_NAME = 'metrodb';

    expect(buildDatabaseUrl()).toBe('postgresql://metro:metro123@postgres:5432/metrodb?schema=public');
  });

  it('prefers database host settings over a localhost DATABASE_URL', () => {
    process.env.DATABASE_URL = 'postgresql://metro:metro123@localhost:5438/metrodb?schema=public';
    process.env.DATABASE_HOST = 'postgres';
    process.env.DATABASE_PORT = '5432';
    process.env.DATABASE_USERNAME = 'metro';
    process.env.DATABASE_PASSWORD = 'metro123';
    process.env.DATABASE_NAME = 'metrodb';

    expect(buildDatabaseUrl()).toBe('postgresql://metro:metro123@postgres:5432/metrodb?schema=public');
  });
});
