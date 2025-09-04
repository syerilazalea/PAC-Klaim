import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Claim } from './claim.entity';
import { ClaimsService } from './claims.service';
import { ClaimsController } from './claims.controller';
import { ClaimAttachmentsModule } from 'src/claim-attachments/claim-attachments.module';
import { ReviewsModule } from '../reviews/reviews.module';

@Module({
   imports: [
    TypeOrmModule.forFeature([Claim]),
    ClaimAttachmentsModule,
    ReviewsModule,
  ],
  providers: [ClaimsService],
  controllers: [ClaimsController]
})
export class ClaimsModule {}
