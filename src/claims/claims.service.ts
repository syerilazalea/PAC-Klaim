import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Claim } from './claim.entity';
import { CreateClaimDto } from './dto/create-claim.dto';
import { ClaimAttachmentsService } from '../claim-attachments/claim-attachments.service';
import { ReviewsService } from '../reviews/reviews.service';
import { CreateReviewDto } from '../reviews/dto/create-review.dto';

@Injectable()
export class ClaimsService {
  constructor(
    @InjectRepository(Claim)
    private claimsRepository: Repository<Claim>,

    private readonly claimAttachmentsService: ClaimAttachmentsService,
    private readonly reviewsService: ReviewsService,
  ) {}

  async findAll(): Promise<Claim[]> {
    return this.claimsRepository.find({
      relations: ['attachments', 'reviews'],
    });
  }

  async findOne(id: string): Promise<Claim> {
    return this.claimsRepository.findOne({
      where: { id },
      relations: ['attachments', 'reviews'],
    });
  }

  async createMany(
    createClaimDtos: CreateClaimDto[],
    files: Express.Multer.File[],
    hrUserId: string,
  ): Promise<Claim[]> {
    const claimDto = createClaimDtos[0];

    const claim = this.claimsRepository.create(claimDto);
    const savedClaim = await this.claimsRepository.save(claim);

    if (files && files.length > 0) {
      await this.claimAttachmentsService.addAttachments(savedClaim, files);
    }

    // otomatis generate review pending
    const reviewDto: CreateReviewDto = {
      user_id: hrUserId, // HR default
      claim_id: savedClaim.id,
      status_id: null, // pending
      description: 'Review awal, menunggu keputusan HR',
    };
    await this.reviewsService.create(reviewDto);

    return [savedClaim];
  }

  // fungsi untuk generate review pending untuk semua claim existing
  async generatePendingReviewsForExistingClaims(hrUserId: string): Promise<void> {
    const claims = await this.claimsRepository.find({ relations: ['reviews'] });
    await this.reviewsService.generatePendingReviewsForExistingClaims(claims, hrUserId);
  }
}
