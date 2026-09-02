import { Controller, Get } from '@nestjs/common'
import { SkipThrottle } from '@nestjs/throttler'
import { LlmService } from './chat/llm.service'
import { RagService } from './rag/rag.service'

@Controller('health')
@SkipThrottle()
export class HealthController {
  constructor(
    private readonly llm: LlmService,
    private readonly rag: RagService
  ) {}

  @Get()
  check() {
    return {
      ok: true,
      service: 'portfolio-ai',
      llm: {
        provider: this.llm.provider,
        model: this.llm.model,
        configured: this.llm.configured
      },
      retrieval: this.rag.usesVectorSearch ? 'pgvector' : 'base local (sem banco)'
    }
  }
}
