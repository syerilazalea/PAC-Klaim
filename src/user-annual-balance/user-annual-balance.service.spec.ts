import { Test, TestingModule } from '@nestjs/testing';
import { UserAnnualBalanceService } from './user-annual-balance.service';

describe('UserAnnualBalanceService', () => {
  let service: UserAnnualBalanceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserAnnualBalanceService],
    }).compile();

    service = module.get<UserAnnualBalanceService>(UserAnnualBalanceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
