import { IsUUID, IsString, IsOptional } from 'class-validator';

export class CreateReviewDto {
  @IsUUID()
  user_id: string;

  @IsUUID()
  claim_id: string;

  @IsOptional()
  @IsUUID()
  status_id?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
