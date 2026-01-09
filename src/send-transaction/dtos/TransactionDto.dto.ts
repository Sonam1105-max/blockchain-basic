import { IsEthereumAddress, isEthereumAddress, IsNotEmpty, IsNumber,Min } from "class-validator";

export class TransactionDto{
    @IsNotEmpty()
    privateKey: string;
    @IsEthereumAddress()
    receiverAddress:string;
    @IsNumber()
    @Min(0.000001)
    value:number;
}