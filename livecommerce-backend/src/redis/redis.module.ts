import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

export const REDIS = 'REDIS_CLIENT';

@Global()
@Module({
  providers: [
    {
      provide: REDIS,
      useFactory: (config: ConfigService) => {
        const host = config.get<string>('REDIS_HOST') || '127.0.0.1';
        const port = Number(config.get<number>('REDIS_PORT') || 6379);
        const client = new Redis({ host, port });
        return client;
      },
      inject: [ConfigService],
    },
  ],
  exports: [REDIS],
})
export class RedisModule {}

export default RedisModule;
