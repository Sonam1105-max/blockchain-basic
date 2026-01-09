import { Test, TestingModule } from '@nestjs/testing';
import { SmartContractWriteService } from './smart-contract-write.service';

describe('SmartContractWriteService', () => {
  let service: SmartContractWriteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SmartContractWriteService],
    }).compile();

    service = module.get<SmartContractWriteService>(SmartContractWriteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
