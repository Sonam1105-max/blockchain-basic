import { Controller, Get, Param } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { getBalance } from './dtos/getBalance.dto';

@Controller('wallet')
export class WalletController {
    constructor(private walletService: WalletService){}
    @Get('getBalanceETH/:address')
    getBalance(@Param() address:getBalance){
        return this.walletService.getBalanceETH(address.address);
    }   

}
