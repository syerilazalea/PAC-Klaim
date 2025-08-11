import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly repo: Repository<Review>,
  ) {}

  findAll(): Promise<Review[]> {
    return this.repo.find();
  }

  create(dto: CreateReviewDto): Promise<Review> {
    const review = this.repo.create(dto);
    return this.repo.save(review);
  }
}
