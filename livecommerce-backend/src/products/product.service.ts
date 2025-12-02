import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateProductDto, sellerId: string) {
    return this.prisma.client.product.create({
      data: { ...dto, sellerId },
    });
  }

  findAll() {
    return this.prisma.client.product.findMany();
  }

  findOne(id: string) {
    return this.prisma.client.product.findUnique({ where: { id } });
  }

  update(id: string, dto: UpdateProductDto) {
    return this.prisma.client.product.update({ where: { id }, data: dto as any });
  }

  remove(id: string) {
    return this.prisma.client.product.delete({ where: { id } });
  }
}

export default ProductService;
