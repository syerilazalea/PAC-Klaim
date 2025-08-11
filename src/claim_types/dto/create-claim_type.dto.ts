import { IsNotEmpty, IsString } from 'class-validator';

export class CreateClaimTypeDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsString()
  description?: string;
}
