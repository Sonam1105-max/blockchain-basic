import { Test, TestingModule } from '@nestjs/testing';
import { SmartContractReadService } from './smart-contract-read.service';

describe('SmartContractReadService', () => {
  let service: SmartContractReadService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SmartContractReadService],
    }).compile();

    service = module.get<SmartContractReadService>(SmartContractReadService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
