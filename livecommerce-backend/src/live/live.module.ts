import { Module } from '@nestjs/common';
import LiveService from './live.service';
import { LiveGateway } from './live.gateway';
import LiveController from './live.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [LiveService, LiveGateway],
  controllers: [LiveController],
})
export class LiveModule {}

export default LiveModule;
