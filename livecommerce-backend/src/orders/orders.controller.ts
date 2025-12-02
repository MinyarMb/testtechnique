import { Controller, Post, UseGuards, Body, Request, Get, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('orders')
export class OrdersController {
  constructor(private service: OrdersService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ACHETEUR')
  @Post()
  async create(@Request() req, @Body() dto: CreateOrderDto) {
    return this.service.create(req.user.id, dto.items);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('VENDEUR', 'SUPER_ADMIN', 'ACHETEUR')
  @Get(':id')
  async find(@Param('id') id: string) {
    return this.service.findById(id);
  }
}

export default OrdersController;
