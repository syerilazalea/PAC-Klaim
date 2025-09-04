import { IsUUID, IsString, IsDateString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateClaimDto {
  @ApiProperty()
  @IsUUID()
  user_id: string;

  @ApiProperty()
  @IsUUID()
  claim_type_id: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  desc1?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  desc2?: string;

  @ApiProperty()
  @IsDateString()
  transaction_date: string;

  @ApiProperty()
  @Type(() => Number) // ubah otomatis dari string -> number
  @IsNumber()
  transaction_total: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsUUID()
  status_id?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  attachment?: string;
}
