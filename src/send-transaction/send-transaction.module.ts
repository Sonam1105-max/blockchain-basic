import { Module } from '@nestjs/common';
import { SendTransactionService } from './send-transaction.service';

@Module({
  providers: [SendTransactionService]
})
export class SendTransactionModule {}
