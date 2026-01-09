import { Test, TestingModule } from '@nestjs/testing';
import { ReadEventService } from './read-event.service';

describe('ReadEventService', () => {
  let service: ReadEventService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReadEventService],
    }).compile();

    service = module.get<ReadEventService>(ReadEventService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
