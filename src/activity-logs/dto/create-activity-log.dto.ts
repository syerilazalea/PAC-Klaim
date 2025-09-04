import { IsUUID, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateActivityLogDto {
  @ApiProperty({
    description: 'ID klaim terkait log ini',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    required: false, 
  })
  @IsOptional()
  @IsUUID()
  claim_id?: string;

  @ApiProperty({
    description: 'ID review terkait log ini',
    example: '6fa459ea-ee8a-3ca4-894e-db77e160355e',
    required: false,
  })
  @IsOptional()
  @IsUUID()
  review_id?: string;

  @ApiProperty({
    description: 'ID pembayaran terkait log ini',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @IsOptional()
  @IsUUID()
  payment_id?: string;
}
