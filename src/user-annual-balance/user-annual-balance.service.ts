import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAnnualBalance } from './user-annual-balance.entity';
import { CreateUserAnnualBalanceDto } from './dto/create-user-annual-balance.dto';

@Injectable()
export class UserAnnualBalanceService {
  constructor(
    @InjectRepository(UserAnnualBalance)
    private readonly userAnnualBalanceRepo: Repository<UserAnnualBalance>,
  ) {}

  findAll(): Promise<UserAnnualBalance[]> {
    return this.userAnnualBalanceRepo.find({ relations: ['user', 'claimType'] });
  }

  create(dto: CreateUserAnnualBalanceDto): Promise<UserAnnualBalance> {
    const balance = this.userAnnualBalanceRepo.create(dto);
    return this.userAnnualBalanceRepo.save(balance);
  }
}
