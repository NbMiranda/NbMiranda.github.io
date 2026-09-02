import { Module } from '@nestjs/common'
import { RagModule } from '../rag/rag.module'
import { ChatController } from './chat.controller'
import { ChatService } from './chat.service'
import { LlmService } from './llm.service'
import { UsageService } from './usage.service'

@Module({
  imports: [RagModule],
  controllers: [ChatController],
  providers: [ChatService, LlmService, UsageService],
})
export class ChatModule {}
