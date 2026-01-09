import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WalletController } from './wallet/wallet.controller';
import { WalletService } from './wallet/wallet.service';
import { WalletModule } from './wallet/wallet.module';
import { ConfigModule } from '@nestjs/config';
import { SendTranscationController } from './send-transaction/send-transcation.controller';
import { SendTransactionModule } from './send-transaction/send-transaction.module';
import { SendTransactionService } from './send-transaction/send-transaction.service';
import { ReadEventController } from './read-event/read-event.controller';
import { ReadEventModule } from './read-event/read-event.module';
import { ReadEventService } from './read-event/read-event.service';
import { SmartContractReadModule } from './smart-contract-read/smart-contract-read.module';
import { SmartContractReadService } from './smart-contract-read/smart-contract-read.service';
import { SmartContractWriteModule } from './smart-contract-write/smart-contract-write.module';

@Module({
  imports: [WalletModule, ConfigModule.forRoot({
    isGlobal:true,
  }), SendTransactionModule, ReadEventModule, SmartContractReadModule, SmartContractWriteModule],
  controllers: [AppController, WalletController, SendTranscationController, ReadEventController],
  providers: [AppService, WalletService,SendTransactionService,ReadEventService, SmartContractReadService],
})
export class AppModule {}
