import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LiveService {
  constructor(private prisma: PrismaService) {}

  create(dto: { title: string }, sellerId: string) {
    return this.prisma.client.liveSession.create({ data: { title: dto.title, status: 'SCHEDULED', sellerId } });
  }

  findAll() {
    return this.prisma.client.liveSession.findMany({ where: { status: 'ACTIVE' } });
  }

  findOne(id: string) {
    return this.prisma.client.liveSession.findUnique({ where: { id } });
  }

  async start(id: string) {
    return this.prisma.client.liveSession.update({ where: { id }, data: { status: 'ACTIVE' } });
  }

  async end(id: string) {
    return this.prisma.client.liveSession.update({ where: { id }, data: { status: 'ENDED' } });
  }
}

export default LiveService;
