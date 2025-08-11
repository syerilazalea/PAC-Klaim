import { IsUUID, IsString, IsDateString, IsNumber, IsOptional } from 'class-validator';

export class CreateClaimDto {
  @IsUUID()
  user_id: string;

  @IsUUID()
  claim_type_id: string;

  @IsOptional()
  @IsString()
  desc1?: string;

  @IsOptional()
  @IsString()
  desc2?: string;

  @IsDateString()
  transaction_date: string;

  @IsNumber()
  transaction_total: number;

  @IsOptional()
  @IsUUID()
  status_id?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  attachment?: string;
}
