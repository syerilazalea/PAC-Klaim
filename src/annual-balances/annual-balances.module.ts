// src/annual-balances/annual-balances.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnnualBalance } from './annual-balance.entity';
import { AnnualBalancesService } from './annual-balances.service';
import { AnnualBalancesController } from './annual-balances.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AnnualBalance])],
  controllers: [AnnualBalancesController],
  providers: [AnnualBalancesService],
})
export class AnnualBalancesModule {}
