import { Test, TestingModule } from '@nestjs/testing';
import { SendTranscationController } from './send-transcation.controller';

describe('SendTranscationController', () => {
  let controller: SendTranscationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SendTranscationController],
    }).compile();

    controller = module.get<SendTranscationController>(SendTranscationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
