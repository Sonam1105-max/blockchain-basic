import { Module } from '@nestjs/common';
import { SmartContractWriteService } from './smart-contract-write.service';
import { SmartContractWriteController } from './smart-contract-write.controller';

@Module({
  providers: [SmartContractWriteService],
  controllers: [SmartContractWriteController]
})
export class SmartContractWriteModule {}
