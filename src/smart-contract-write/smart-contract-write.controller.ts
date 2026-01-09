import { Controller, Post, Param, Body } from '@nestjs/common';
import {SmartContractWriteService} from './smart-contract-write.service';

@Controller('smart-contract-write')
export class SmartContractWriteController {
    constructor(private smartContractWriteService:SmartContractWriteService){}
    @Post('transferETH')
    transferBalance(@Body('privateKey') privateKey:string){
        return this.smartContractWriteService.transferBalanceETH(privateKey);
    }
}
