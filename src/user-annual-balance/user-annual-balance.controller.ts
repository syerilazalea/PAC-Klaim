// src/user-annual-balance/user-annual-balance.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserAnnualBalanceService } from './user-annual-balance.service';
import { CreateUserAnnualBalanceDto } from './dto/create-user-annual-balance.dto';

@Controller('user-annual-balance')
export class UserAnnualBalanceController {
  constructor(private readonly service: UserAnnualBalanceService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: CreateUserAnnualBalanceDto) {
    return this.service.create(dto);
  }
}
