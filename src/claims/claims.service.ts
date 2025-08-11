import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Claim } from './claim.entity';
import { CreateClaimDto } from './dto/create-claim.dto';
import * as fs from 'fs';
import * as path from 'path';
import { ClaimAttachmentsService } from '../claim-attachments/claim-attachments.service'; 

@Injectable()
export class ClaimsService {
  constructor(
    @InjectRepository(Claim)
    private claimsRepository: Repository<Claim>,
    private readonly claimAttachmentsService: ClaimAttachmentsService,
  ) {}

  findAll(): Promise<Claim[]> {
    return this.claimsRepository.find({
      relations: ['attachments', 'user', 'claim_type', 'payments', 'status'],
    });
  }

  findOne(id: string) {
    return this.claimsRepository.findOne({
      where: { id },
      relations: ['attachments', 'user', 'claim_type', 'payments', 'status'],
    });
  }


  create(createClaimDto: CreateClaimDto): Promise<Claim> {
    const claim = this.claimsRepository.create(createClaimDto);
    return this.claimsRepository.save(claim);
  }
  
  async createMany(
    createClaimDtos: CreateClaimDto[],
    files: Express.Multer.File[],
  ): Promise<Claim[]> {
    const claimDto = createClaimDtos[0];

    const claim = this.claimsRepository.create(claimDto);
    const savedClaim = await this.claimsRepository.save(claim);

    if (files && files.length > 0) {
      await this.claimAttachmentsService.addAttachments(savedClaim, files);
    }

    return [savedClaim];
  }
}

