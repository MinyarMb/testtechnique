import { Injectable } from '@nestjs/common';
import PrismaService from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const hashed = await bcrypt.hash(createUserDto.password, 10);
    return this.prisma.client.user.create({
      data: {
        email: createUserDto.email,
        password: hashed,
      },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.client.user.findUnique({ where: { email } });
  }

  async findById(id: string) {
    return this.prisma.client.user.findUnique({ where: { id } });
  }
}

export default UsersService;
