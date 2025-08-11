import { Controller, Get, Post, Body } from '@nestjs/common';
import { StatusesService } from './statuses.service';
import { CreateStatusDto } from './dto/create-status.dto';

@Controller('statuses')
export class StatusesController {
  constructor(private readonly service: StatusesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: CreateStatusDto) {
    return this.service.create(dto);
  }
}
