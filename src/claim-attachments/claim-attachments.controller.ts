import { Controller, Get, Param } from '@nestjs/common';
import { ClaimAttachmentsService } from './claim-attachments.service';

@Controller('claim-attachments')
export class ClaimAttachmentsController {
  constructor(private readonly service: ClaimAttachmentsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':claimId')
  findByClaim(@Param('claimId') claimId: string) {
    return this.service.findByClaimId(claimId);
  }
}

