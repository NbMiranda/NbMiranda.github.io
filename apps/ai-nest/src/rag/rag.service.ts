import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { DbService } from './db.service'
import { EmbeddingsService } from './embeddings.service'
import { LocalRetrieverService } from './local-retriever.service'

export type Chunk = {
  id: number
  content: string
  source: string
  section: string | null
  distance: number
}

@Injectable()
export class RagService {
  private readonly logger = new Logger(RagService.name)

  constructor(
    private readonly config: ConfigService,
    private readonly db: DbService,
    private readonly embeddings: EmbeddingsService,
    private readonly local: LocalRetrieverService
  ) {}

  get usesVectorSearch(): boolean {
    return Boolean(this.config.get<string>('DATABASE_URL'))
  }

  async retrieve(question: string, limit = 5): Promise<Chunk[]> {
    if (!this.usesVectorSearch) return this.local.retrieve(question, limit)

    try {
      const vector = await this.embeddings.embed(question)

      const { rows } = await this.db.query<Chunk>(
        `SELECT id,
                content,
                metadata->>'source'  AS source,
                metadata->>'section' AS section,
                embedding <=> $1::vector AS distance
           FROM documents
          ORDER BY embedding <=> $1::vector
          LIMIT $2`,
        [JSON.stringify(vector), limit]
      )

      return rows
    } catch (error) {
      this.logger.warn(`Busca vetorial falhou, usando a base local: ${String(error)}`)
      return this.local.retrieve(question, limit)
    }
  }
}
