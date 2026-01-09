import { Controller, Get } from '@nestjs/common';
import {SmartContractReadService} from './smart-contract-read.service';

@Controller('smart-contract-read')
export class SmartContractReadController {
    constructor(private smartContractReadService: SmartContractReadService){}
    @Get('readContract')
    getSmartContractName(){
        return this.smartContractReadService.getContractName();
    }
    @Get('readSymbol')
    getSmartContractDecimals(){
        return this.smartContractReadService.getContractSymbol();
    }
}
