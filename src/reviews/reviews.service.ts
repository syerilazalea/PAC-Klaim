import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { Claim } from '../claims/claim.entity';
import { Payment } from '../payments/payment.entity';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,

    @InjectRepository(Claim)
    private readonly claimRepo: Repository<Claim>,

    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
  ) {}

  findAll(): Promise<Review[]> {
    return this.reviewRepo.find();
  }

  create(dto: CreateReviewDto): Promise<Review> {
    const review = this.reviewRepo.create(dto);
    return this.reviewRepo.save(review);
  }

  async updateReviewStatus(
    reviewId: string,
    statusId: string,
    description?: string,
    reviewerId?: string,
  ): Promise<Review> {
    const review = await this.reviewRepo.findOne({ where: { id: reviewId } });
    if (!review) throw new Error('Review not found');

    review.status_id = statusId;
    if (description !== undefined) review.description = description;
    if (reviewerId) review.user_id = reviewerId;
    await this.reviewRepo.save(review);

    const claim = await this.claimRepo.findOne({ where: { id: review.claim_id } });
    if (!claim) throw new Error('Claim not found');

    claim.status_id = statusId;
    await this.claimRepo.save(claim);

    const APPROVED_STATUS_UUID = 'uuid-status-approved';
    if (statusId === APPROVED_STATUS_UUID) {
      await this.paymentRepo.save({
        claim_id: claim.id,
        amount: claim.transaction_total,
        payment_date: new Date(),
        status: 'pending',
        user_id: null,
      });
    }

    return review;
  }

  // generate review pending untuk claims existing
  async generatePendingReviewsForExistingClaims(claims: Claim[], hrUserId: string): Promise<void> {
    for (const claim of claims) {
      if (!claim.reviews || claim.reviews.length === 0) {
        const reviewDto: CreateReviewDto = {
          user_id: hrUserId, // HR default
          claim_id: claim.id,
          status_id: null, // pending
          description: 'Review awal, menunggu keputusan HR',
        };
        const review = this.reviewRepo.create(reviewDto);
        await this.reviewRepo.save(review);
      }
    }
  }
}
