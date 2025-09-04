import { ApiProperty } from '@nestjs/swagger';

export class CreateAnnualBalanceDto {
  @ApiProperty()
  claim_type_id: string;
  total: number;
}
