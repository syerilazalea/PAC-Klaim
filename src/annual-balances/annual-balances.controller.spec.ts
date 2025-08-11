import { Test, TestingModule } from '@nestjs/testing';
import { AnnualBalancesController } from './annual-balances.controller';

describe('AnnualBalancesController', () => {
  let controller: AnnualBalancesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnnualBalancesController],
    }).compile();

    controller = module.get<AnnualBalancesController>(AnnualBalancesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
