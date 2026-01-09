import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Contract } from 'ethers';
import { JsonRpcProvider } from 'ethers';
import { ERC20_ABI } from 'src/read-event/abi/ERC20.abi';

@Injectable()
export class SmartContractReadService {
    
    private provider:JsonRpcProvider;
   
    constructor(private configService:ConfigService){
        const ALCHEMY_API_KEY=this.configService.getOrThrow<string>('ALCHEMY_API_KEY');
        this.provider=new JsonRpcProvider(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`);
       
            
        
    }
    async getContractName(){
        const ERC20_ADDRESS=this.configService.getOrThrow<string>('ERC20_ADDRESS');
        const contract=new Contract(ERC20_ADDRESS,ERC20_ABI,this.provider);  
        const name=await contract.name();
        return name;
    }
    async getContractSymbol(){
        const ERC20_ADDRESS=this.configService.getOrThrow<string>('ERC20_ADDRESS');
        const contract=new Contract(ERC20_ADDRESS,ERC20_ABI,this.provider);  
        const symbol=await contract.symbol();
        return symbol;
    }
}

