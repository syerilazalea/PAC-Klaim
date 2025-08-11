import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClaimAttachment } from './claim-attachment.entity';
import { Claim } from '../claims/claim.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ClaimAttachmentsService {
  constructor(
    @InjectRepository(ClaimAttachment)
    private readonly attachmentRepo: Repository<ClaimAttachment>,
  ) {}

  async addAttachments(claim: Claim, files: Express.Multer.File[]) {
    const uploadDir = path.join(process.cwd(), 'uploads');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    const attachments = [];

    for (const file of files) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const filename = uniqueSuffix + '-' + file.originalname;
      const filePath = path.join(uploadDir, filename);

      fs.writeFileSync(filePath, file.buffer);

      const attachment = this.attachmentRepo.create({
        claim,
        file_path: filePath,
        file_name: file.originalname,
        file_type: file.mimetype,
      });

      attachments.push(attachment);
    }

    return this.attachmentRepo.save(attachments);
  }

  async findByClaimId(claimId: string) {
    return this.attachmentRepo.find({
      where: { claim: { id: claimId } },
    });
  }

  async findAll() {
    return this.attachmentRepo.find();
  }
}
