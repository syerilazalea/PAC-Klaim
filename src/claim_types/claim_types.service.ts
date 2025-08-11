import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClaimType } from './claim_type.entity';
import { CreateClaimTypeDto } from './dto/create-claim_type.dto';

@Injectable()
export class ClaimTypesService {
  constructor(
    @InjectRepository(ClaimType)
    private claimTypeRepo: Repository<ClaimType>,
  ) {}

  async create(dto: CreateClaimTypeDto): Promise<ClaimType> {
    const claimType = this.claimTypeRepo.create(dto);
    return this.claimTypeRepo.save(claimType);
  }

  async findAll(): Promise<ClaimType[]> {
    return this.claimTypeRepo.find();
  }
}
