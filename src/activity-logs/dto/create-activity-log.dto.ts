import { IsUUID, IsOptional } from 'class-validator';

export class CreateActivityLogDto {
  @IsOptional()
  @IsUUID()
  claim_id?: string;

  @IsOptional()
  @IsUUID()
  review_id?: string;

  @IsOptional()
  @IsUUID()
  payment_id?: string;
}
