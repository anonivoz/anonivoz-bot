import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupportChatService } from './support-chat.service';

@Module({
  imports: [ConfigModule],
  providers: [SupportChatService],
  exports: [SupportChatService],
})
export class SupportChatModule {}
