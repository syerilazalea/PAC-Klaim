import { IsUUID, IsString, IsOptional } from 'class-validator';

export class CreatePaymentDto {
  @IsUUID()
  claim_id: string;

  @IsUUID()
  review_id: string;

  @IsOptional()
  @IsUUID()
  payment_method_id?: string;

  @IsOptional()
  @IsString()
  bank?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  proof?: string;

  @IsUUID()
  user_id: string;
}
