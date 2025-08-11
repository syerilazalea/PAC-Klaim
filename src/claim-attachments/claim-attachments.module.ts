import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClaimAttachment } from './claim-attachment.entity';
import { ClaimAttachmentsService } from './claim-attachments.service';
import { ClaimAttachmentsController } from './claim-attachments.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ClaimAttachment])],
  providers: [ClaimAttachmentsService],
  controllers: [ClaimAttachmentsController],
  exports: [ClaimAttachmentsService],
})
export class ClaimAttachmentsModule {}
