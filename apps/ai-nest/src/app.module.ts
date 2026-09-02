import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_GUARD } from '@nestjs/core'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { ChatModule } from './chat/chat.module'
import { LlmService } from './chat/llm.service'
import { RagModule } from './rag/rag.module'
import { HealthController } from './health.controller'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: Number(process.env.RATE_LIMIT_TTL_MS ?? 600_000),
        limit: Number(process.env.RATE_LIMIT_MAX ?? 10),
      },
    ]),
    ChatModule,
    RagModule,
  ],
  controllers: [HealthController],
  providers: [LlmService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
