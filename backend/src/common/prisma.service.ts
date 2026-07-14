import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

export function buildDatabaseUrl(): string {
  const hasHostSettings = Boolean(
    process.env.DATABASE_HOST ||
      process.env.DATABASE_PORT ||
      process.env.DATABASE_USERNAME ||
      process.env.DATABASE_PASSWORD ||
      process.env.DATABASE_NAME,
  );

  if (!hasHostSettings && process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const host = process.env.DATABASE_HOST ?? 'localhost';
  const port = process.env.DATABASE_PORT ?? '5432';
  const username = process.env.DATABASE_USERNAME ?? 'metro';
  const password = process.env.DATABASE_PASSWORD ?? 'metro123';
  const database = process.env.DATABASE_NAME ?? 'metrodb';

  return `postgresql://${username}:${password}@${host}:${port}/${database}?schema=public`;
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      datasources: {
        db: {
          url: buildDatabaseUrl(),
        },
      },
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
