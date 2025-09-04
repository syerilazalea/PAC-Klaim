import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UploadedFiles,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { ClaimsService } from './claims.service';
import { CreateClaimDto } from './dto/create-claim.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ReviewsService } from '../reviews/reviews.service';

@Controller('claims')
export class ClaimsController {
  constructor(
    private readonly claimsService: ClaimsService,
    private readonly reviewsService: ReviewsService,
  ) {}

  @Post('generate-pending-reviews')
  async generatePendingReviews(@Req() req: any) {
    const claims = await this.claimsService.findAll();
    const hrUserId = req.user?.id;
    await this.reviewsService.generatePendingReviewsForExistingClaims(
      claims,
      hrUserId,
    );
    return {
      message: 'Pending reviews generated for all claims without review',
    };
  }

  @Get()
  findAll() {
    return this.claimsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.claimsService.findOne(id);
  }

  // 👇 versi tanpa AuthGuard
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() body: CreateClaimDto,
    @Req() req: any,
  ) {
    console.log('✅ Body:', body);
    console.log('✅ Files:', files);

    // sementara userId hardcode, atau ambil dari body
    const userId = body.user_id;

    return this.claimsService.createMany([body], files, userId);
  }
}
