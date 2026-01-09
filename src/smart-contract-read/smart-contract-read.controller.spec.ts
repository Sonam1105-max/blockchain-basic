import { Test, TestingModule } from '@nestjs/testing';
import { SmartContractReadController } from './smart-contract-read.controller';

describe('SmartContractReadController', () => {
  let controller: SmartContractReadController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SmartContractReadController],
    }).compile();

    controller = module.get<SmartContractReadController>(SmartContractReadController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
