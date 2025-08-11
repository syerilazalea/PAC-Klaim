// src/annual-balances/annual-balances.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnnualBalance } from './annual-balance.entity';
import { CreateAnnualBalanceDto } from './dto/create-annual-balance.dto';

@Injectable()
export class AnnualBalancesService {
  constructor(
    @InjectRepository(AnnualBalance)
    private readonly repo: Repository<AnnualBalance>,
  ) {}

  findAll(): Promise<AnnualBalance[]> {
    return this.repo.find({ relations: ['claimType'] });
  }

  create(dto: CreateAnnualBalanceDto): Promise<AnnualBalance> {
    const entry = this.repo.create(dto);
    return this.repo.save(entry);
  }
}
