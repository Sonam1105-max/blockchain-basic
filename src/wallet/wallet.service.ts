import { BadRequestException, Injectable } from '@nestjs/common';
import { ethers, JsonRpcProvider } from 'ethers';
//import { AlchemyProvider } from 'node_modules/ethers/lib.esm';
import { ConfigService } from '@nestjs/config';
import { getBalance } from './dtos/getBalance.dto';

@Injectable()
export class WalletService {
    private provider:JsonRpcProvider;
    constructor(private readonly configService: ConfigService){
        const ALCHEMY_API_KEY=this.configService.get<string>('ALCHEMY_API_KEY')
        this.provider =new JsonRpcProvider(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`);
    }
    async getBalanceETH(address:string){
        console.log("Address is :"+address);
        if(!ethers.isAddress(address)){
            throw new BadRequestException('Invalid address');
        };
        const balanceWei = await this.provider.getBalance(address);
        const balance =ethers.formatEther(balanceWei);
        const unit='ETH';
        return {address,balance,unit};

    }
}
