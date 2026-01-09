import { Controller,Get, Param } from '@nestjs/common';
import { ReadEventService } from './read-event.service';

@Controller('read-event')
export class ReadEventController {
    constructor(private readEventService: ReadEventService){}
    @Get('eventHistory/:event')
    readEventHistory(@Param('event') event: string){
        return this.readEventService.getHistory(event);
    }
}
