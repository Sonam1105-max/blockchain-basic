import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JsonRpcProvider,ethers, Contract, Interface } from 'ethers';
import {ERC20_ABI} from './abi/ERC20.abi'


@Injectable()
export class SmartContractWriteService {
    private provider;
    constructor(private configService:ConfigService){
        const url=this.configService.get<string>('TENDERLY_RPC_URL')
        this.provider=new JsonRpcProvider(url);
    }
    async transferBalanceETH(privateKey:string){

        const ERC20_ADDRESS = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" ;// USDC Contract
        const contract = new Contract(ERC20_ADDRESS, ERC20_ABI, this.provider) ;
        // Define reciever
        const RECIEVER = "0x7f10e558bdF63582682B6eafF344e194C627d0a2" // Your account address 2
          // Setup wallet
        const wallet = new ethers.Wallet(privateKey, this.provider);
        console.log(await this.provider.getNetwork());

        // Get ERC20 balances
        const senderBalanceBefore = await contract.balanceOf(wallet.address);
        const recieverBalanceBefore = await contract.balanceOf(RECIEVER);

        // Log ERC20 balances
        console.log(`\nReading from ${ERC20_ADDRESS}\n`)
        console.log(`Sender balance before: ${senderBalanceBefore}\n`)
        console.log(`Reciever balance before: ${recieverBalanceBefore}\n`)

        // Setup amount to transfer
        const decimals=await contract.decimals();
        const AMOUNT=ethers.parseUnits("1",decimals);

        // Create transaction
        const transaction=await (contract as any).connect(wallet).transfer(RECIEVER,AMOUNT);

        // Wait transaction
            await this.provider.waitForTransaction(transaction.hash);

        // Log transaction
        console.log(transaction);

        // Get ERC20 balances
        const senderBalanceAfter = await contract.balanceOf(wallet.address);
        console.log("Sender wallet address: "+wallet.address);
        const recieverBalanceAfter = await contract.balanceOf(RECIEVER);

        console.log(`\nBalance of sender: ${senderBalanceAfter}`);
        console.log(`Balance of reciever: ${recieverBalanceAfter}\n`);
            
    return transaction;
    }
}
