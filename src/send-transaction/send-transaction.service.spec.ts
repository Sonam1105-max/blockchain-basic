import { Test, TestingModule } from '@nestjs/testing';
import { SendTransactionService } from './send-transaction.service';

describe('SendTransactionService', () => {
  let service: SendTransactionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SendTransactionService],
    }).compile();

    service = module.get<SendTransactionService>(SendTransactionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
