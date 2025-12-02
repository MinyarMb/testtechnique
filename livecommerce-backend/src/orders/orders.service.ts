import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LiveGateway } from '../live/live.gateway';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService, private liveGateway: LiveGateway) {}

  async create(buyerId: string, items: Array<{ productId: string; quantity: number }>) {
    // Validate stock and create order in transaction
    return await this.prisma.client.$transaction(async (tx) => {
      let total = 0;
      for (const it of items) {
        const p = await tx.product.findUnique({ where: { id: it.productId } });
        if (!p) throw new BadRequestException('Product not found');
        if (p.stock < it.quantity) throw new BadRequestException('Insufficient stock');
        total += p.price * it.quantity;
      }

      const order = await tx.order.create({
        data: {
          buyerId,
          totalAmount: total,
          status: 'PENDING',
        },
      });

      const orderItems = await Promise.all(
        items.map(async (it) => {
          const p = await tx.product.findUnique({ where: { id: it.productId } });
          if (!p) throw new BadRequestException('Product not found');
          await tx.product.update({ where: { id: it.productId }, data: { stock: p.stock - it.quantity } });
          return tx.orderItem.create({ data: { orderId: order.id, productId: it.productId, quantity: it.quantity, pricePaid: p.price } });
        }),
      );

      // emit events
      this.liveGateway.notifyOrder({ order, items: orderItems });
      for (const it of items) {
        const p = await tx.product.findUnique({ where: { id: it.productId } });
        if (p) this.liveGateway.notifyStockUpdate(it.productId, p.stock);
      }

      return { order, items: orderItems };
    });
  }

  async findById(id: string) {
    return this.prisma.client.order.findUnique({ where: { id }, include: { items: true } });
  }
}

export default OrdersService;
