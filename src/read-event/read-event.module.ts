import { Module } from '@nestjs/common';
import { ReadEventService } from './read-event.service';

@Module({
  providers: [ReadEventService]
})
export class ReadEventModule {}
