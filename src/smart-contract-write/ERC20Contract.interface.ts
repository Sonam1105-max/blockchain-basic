import { BaseContract, ContractTransactionResponse } from 'ethers';

export interface ERC20Contract extends BaseContract {
  balanceOf(address: string): Promise<bigint>;
  decimals(): Promise<number>;
  transfer(
    to: string,
    amount: bigint
  ): Promise<ContractTransactionResponse>;
}
