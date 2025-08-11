
export class CreateUserAnnualBalanceDto {
  user_id: string;
  claim_type_id: string;
  year: number;
  total_limit: number;
  used_limit: number;
}
