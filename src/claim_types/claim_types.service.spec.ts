import { Test, TestingModule } from '@nestjs/testing';
import { ClaimTypesService } from './claim_types.service';

describe('ClaimTypesService', () => {
  let service: ClaimTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClaimTypesService],
    }).compile();

    service = module.get<ClaimTypesService>(ClaimTypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
