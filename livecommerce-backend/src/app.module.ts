import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { RedisModule } from './redis/redis.module';
import { ProductModule } from './products/product.module';
import { OrdersModule } from './orders/orders.module';
import { LiveModule } from './live/live.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, RedisModule, ProductModule, OrdersModule, LiveModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
