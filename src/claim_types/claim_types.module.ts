import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClaimTypesService } from './claim_types.service';
import { ClaimTypesController } from './claim_types.controller';
import { ClaimType } from './claim_type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClaimType])],
  controllers: [ClaimTypesController],
  providers: [ClaimTypesService],
})
export class ClaimTypesModule {}
