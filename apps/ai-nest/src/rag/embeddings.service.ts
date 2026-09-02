import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class EmbeddingsService {
  private readonly logger = new Logger(EmbeddingsService.name)

  constructor(private readonly config: ConfigService) {}

  async embed(text: string): Promise<number[]> {
    const model = this.config.get<string>('EMBEDDING_MODEL', 'text-embedding-004')
    const key = this.config.getOrThrow<string>('GEMINI_API_KEY')

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${key}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          model: `models/${model}`,
          content: { parts: [{ text }] },
        }),
      },
    )

    if (!res.ok) {
      const body = await res.text()
      this.logger.error(`Falha ao gerar embedding: ${res.status} ${body.slice(0, 200)}`)
      throw new Error('embedding_failed')
    }

    const json = (await res.json()) as { embedding: { values: number[] } }
    return json.embedding.values
  }
}
