import { Injectable, OnModuleDestroy } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Pool } from 'pg'

@Injectable()
export class DbService implements OnModuleDestroy {
  private pool: Pool | null = null

  constructor(private readonly config: ConfigService) {
    const url = this.config.get<string>('DATABASE_URL')
    if (url) {
      this.pool = new Pool({
        connectionString: url,
        max: 2,
        ssl: { rejectUnauthorized: false }
      })
    }
  }

  get enabled(): boolean {
    return this.pool !== null
  }

  query<T extends Record<string, unknown>>(text: string, params: unknown[] = []) {
    if (!this.pool) throw new Error('database_not_configured')
    return this.pool.query<T>(text, params)
  }

  async onModuleDestroy() {
    await this.pool?.end()
  }
}
