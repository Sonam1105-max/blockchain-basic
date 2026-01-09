import { IsEthereumAddress, IsNumber, IsString } from "class-validator";

export class getBalance{
    @IsEthereumAddress()
    address: string;
//     @IsNumber()
//     balance: number;
//     unit :'ETH';
 }