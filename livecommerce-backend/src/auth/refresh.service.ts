import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { REDIS } from '../redis/redis.module';
import type Redis from 'ioredis';

@Injectable()
export class RefreshService {
  constructor(
    private jwtService: JwtService,
    private config: ConfigService,
    @Inject(REDIS) private readonly redisClient: Redis,
  ) {}

  private keyFor(userId: string) {
    return `refresh:${userId}`;
  }

  async createAndStoreRefreshToken(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET') as string,
      expiresIn: this.config.get<string>('JWT_REFRESH_EXPIRATION') || '7d',
    } as any);
    // store it in redis with TTL
    const ttl = this.config.get<string>('JWT_REFRESH_EXPIRATION') || '7d';
    // parse ttl roughly: if ends with d, convert to seconds
    let seconds = 7 * 24 * 3600;
    if (ttl.endsWith('d')) {
      seconds = parseInt(ttl.slice(0, -1), 10) * 24 * 3600;
    }
    await this.redisClient.set(this.keyFor(user.id), refreshToken, 'EX', seconds);
    return refreshToken;
  }

  async verifyRefreshToken(userId: string, token: string) {
    const stored = await this.redisClient.get(this.keyFor(userId));
    return stored === token;
  }

  async revokeRefreshToken(userId: string) {
    await this.redisClient.del(this.keyFor(userId));
  }
}

export default RefreshService;
