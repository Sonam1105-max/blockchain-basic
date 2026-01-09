import { Test, TestingModule } from '@nestjs/testing';
import { ReadEventController } from './read-event.controller';

describe('ReadEventController', () => {
  let controller: ReadEventController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReadEventController],
    }).compile();

    controller = module.get<ReadEventController>(ReadEventController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
