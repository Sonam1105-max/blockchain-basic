import { BadRequestException, Injectable } from '@nestjs/common';
import { JsonRpcProvider, Contract } from 'ethers';
import {ConfigService} from '@nestjs/config';
import { ERC20_ABI } from './abi/ERC20.abi';

@Injectable()
export class ReadEventService {
    private provider:JsonRpcProvider;
    constructor(private configService: ConfigService){
        const ALCHEMY_API_KEY=this.configService.getOrThrow<string>('ALCHEMY_API_KEY');
        this.provider=new JsonRpcProvider(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`)
    }
    async getHistory(event:string){

        const ERC20_ADDRESS = this.configService.getOrThrow<string>('ERC20_ADDRESS'); // USDC Contract
       // console.log("ERC-20 address: "+ ERC20_ADDRESS);
       // const ERC20_ADDRESS='0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
        if (!ERC20_ADDRESS){
            throw new BadRequestException('Invalid contract address');
        }
        console.log("event: "+event);
        const contract=new Contract('0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',ERC20_ABI,this.provider);
        const block=await this.provider.getBlockNumber();
        const eventHistory=await contract.queryFilter(event,block-1,block);
        return eventHistory.length;
    }
}
