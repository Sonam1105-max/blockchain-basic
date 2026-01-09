import { BadRequestException, Injectable } from '@nestjs/common';
import {ethers, Wallet} from 'ethers';
import { ConfigService } from '@nestjs/config';
import { JsonRpcProvider } from 'node_modules/ethers/lib.esm';

@Injectable()
export class SendTransactionService {
    private provider;
  
    constructor(private configService: ConfigService){
        const url=this.configService.get<string>('TENDERLY_RPC_URL')
        this.provider=new JsonRpcProvider(url);
    }
    async transferETH(privateKey:string, receiverAddress:string, value:number){
        let wallet: Wallet; 
        console.log("Receiveraddress: "+receiverAddress);
        console.log("privateKey: "+privateKey);
        console.log("value: "+value); 
        if (!ethers.isAddress(receiverAddress)){
            throw new BadRequestException(' Invalid receiver Address');
        }
        try{
            wallet= new ethers.Wallet(privateKey,this.provider);
        }catch(err){
            throw new BadRequestException('Invalid key')
        }
        //get sender address
        const senderAddress=await wallet.address;
        const transcation=await wallet.sendTransaction({
            to:receiverAddress,
            value: ethers.parseUnits(value.toString(),18)
        });
        await transcation.wait();
        return transcation;
    }
}
