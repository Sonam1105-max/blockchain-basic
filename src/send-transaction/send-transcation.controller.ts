import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TransactionDto } from './dtos/TransactionDto.dto';
import { SendTransactionService } from './send-transaction.service';

@Controller('sendETH')
export class SendTranscationController {
    constructor(private sendTranctionservice: SendTransactionService){}
    @Post('sendTransaction')
    sendTransaction(@Body() transactionData:TransactionDto){
        return this.sendTranctionservice.transferETH(transactionData.privateKey,transactionData.receiverAddress,transactionData.value);
    }

}
