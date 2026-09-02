import { Module } from '@nestjs/common'
import { DbService } from './db.service'
import { EmbeddingsService } from './embeddings.service'
import { LocalRetrieverService } from './local-retriever.service'
import { RagService } from './rag.service'

@Module({
  providers: [DbService, EmbeddingsService, LocalRetrieverService, RagService],
  exports: [RagService, DbService]
})
export class RagModule {}
