import { Test, TestingModule } from '@nestjs/testing';
import { AnnualBalancesService } from './annual-balances.service';

describe('AnnualBalancesService', () => {
  let service: AnnualBalancesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AnnualBalancesService],
    }).compile();

    service = module.get<AnnualBalancesService>(AnnualBalancesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
