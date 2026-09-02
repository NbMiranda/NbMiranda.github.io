import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { DbService } from '../rag/db.service'

@Injectable()
export class UsageService {
  private memory = { day: '', tokens: 0 }

  constructor(
    private readonly db: DbService,
    private readonly config: ConfigService
  ) {}

  private get budget(): number {
    return Number(this.config.get('DAILY_TOKEN_BUDGET', 200_000))
  }

  private get today(): string {
    return new Date().toISOString().slice(0, 10)
  }

  async withinBudget(): Promise<boolean> {
    if (!this.db.enabled) {
      if (this.memory.day !== this.today) this.memory = { day: this.today, tokens: 0 }
      return this.memory.tokens < this.budget
    }

    const { rows } = await this.db.query<{ tokens: string }>(
      'SELECT tokens FROM usage_daily WHERE day = CURRENT_DATE'
    )
    return Number(rows[0]?.tokens ?? 0) < this.budget
  }

  async record(chars: number): Promise<void> {
    const tokens = Math.ceil(chars / 4)

    if (!this.db.enabled) {
      if (this.memory.day !== this.today) this.memory = { day: this.today, tokens: 0 }
      this.memory.tokens += tokens
      return
    }

    await this.db.query(
      `INSERT INTO usage_daily (day, tokens)
            VALUES (CURRENT_DATE, $1)
       ON CONFLICT (day) DO UPDATE SET tokens = usage_daily.tokens + EXCLUDED.tokens`,
      [tokens]
    )
  }
}
