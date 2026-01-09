import { Test, TestingModule } from '@nestjs/testing';
import { SmartContractWriteController } from './smart-contract-write.controller';

describe('SmartContractWriteController', () => {
  let controller: SmartContractWriteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SmartContractWriteController],
    }).compile();

    controller = module.get<SmartContractWriteController>(SmartContractWriteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
