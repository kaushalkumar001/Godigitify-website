import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    this.$connect()
      .then(() => {
        this.logger.log('Successfully connected to the Prisma database engine.');
      })
      .catch((error) => {
        this.logger.warn(
          `Database connection unavailable at startup (running in degraded mode): ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      });
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Prisma database connection closed.');
  }
}

