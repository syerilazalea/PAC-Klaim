import { Test, TestingModule } from '@nestjs/testing';
import { ClaimTypesController } from './claim_types.controller';

describe('ClaimTypesController', () => {
  let controller: ClaimTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClaimTypesController],
    }).compile();

    controller = module.get<ClaimTypesController>(ClaimTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
