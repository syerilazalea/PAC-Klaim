import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UploadedFiles,
  UseInterceptors
} from '@nestjs/common';
import { ClaimsService } from './claims.service';
import { CreateClaimDto } from './dto/create-claim.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';

@Controller('claims')
export class ClaimsController {
  constructor(private readonly claimsService: ClaimsService) {}

  @Get()
  findAll() {
    return this.claimsService.findAll();
  }

@Get(':id')
findOne(@Param('id') id: string) {
  return this.claimsService.findOne(id);
}

  @Post()
  @UseInterceptors(AnyFilesInterceptor()) // menangkap banyak file
  create(
    @UploadedFiles() files: Express.Multer.File[], // array file
    @Body() body: CreateClaimDto
  ) {
    console.log('Body:', body);
    console.log('Files:', files);

    return this.claimsService.createMany([body], files);
  }
}
