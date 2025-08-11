// src/annual-balances/annual-balances.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { AnnualBalancesService } from './annual-balances.service';
import { CreateAnnualBalanceDto } from './dto/create-annual-balance.dto';

@Controller('annual-balances')
export class AnnualBalancesController {
  constructor(private readonly service: AnnualBalancesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: CreateAnnualBalanceDto) {
    return this.service.create(dto);
  }
}
