import { Controller, Get, Post, Body } from '@nestjs/common';
import { ClaimTypesService } from './claim_types.service';
import { CreateClaimTypeDto } from './dto/create-claim_type.dto';

@Controller('claim_types')
export class ClaimTypesController {
  constructor(private readonly claimTypesService: ClaimTypesService) {}

  @Post()
  create(@Body() dto: CreateClaimTypeDto) {
    return this.claimTypesService.create(dto);
  }

  @Get()
  findAll() {
    return this.claimTypesService.findAll();
  }
}
