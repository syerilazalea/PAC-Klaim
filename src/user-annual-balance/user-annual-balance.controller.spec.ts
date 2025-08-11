import { Test, TestingModule } from '@nestjs/testing';
import { UserAnnualBalanceController } from './user-annual-balance.controller';

describe('UserAnnualBalanceController', () => {
  let controller: UserAnnualBalanceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserAnnualBalanceController],
    }).compile();

    controller = module.get<UserAnnualBalanceController>(UserAnnualBalanceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
