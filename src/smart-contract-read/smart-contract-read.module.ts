import { Module } from '@nestjs/common';
import { SmartContractReadController } from './smart-contract-read.controller';
import { SmartContractReadService } from './smart-contract-read.service';

@Module({
  controllers: [SmartContractReadController],
  providers: [SmartContractReadService]
})
export class SmartContractReadModule {}
