import { Controller, Post, Body, UseGuards, Request, Get, Param } from '@nestjs/common';
import { LiveService } from './live.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('live')
export class LiveController {
  constructor(private service: LiveService) {}

  @Get('active')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('VENDEUR')
  @Post()
  create(@Body() dto: { title: string }, @Request() req) {
    return this.service.create(dto, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('VENDEUR')
  @Post(':id/start')
  start(@Param('id') id: string) {
    return this.service.start(id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('VENDEUR')
  @Post(':id/end')
  end(@Param('id') id: string) {
    return this.service.end(id);
  }
}

export default LiveController;
