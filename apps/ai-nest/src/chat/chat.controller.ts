import { Body, Controller, Logger, Post, Res } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import type { Response } from 'express'
import { ChatDto } from './chat.dto'
import { ChatService } from './chat.service'

@Controller('chat')
export class ChatController {
  private readonly logger = new Logger(ChatController.name)

  constructor(private readonly chat: ChatService) {}

  @Post()
  @Throttle({ default: { limit: 10, ttl: 600_000 } })
  async ask(@Body() dto: ChatDto, @Res() res: Response): Promise<void> {
    res.writeHead(200, {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform',
      connection: 'keep-alive',
    })

    try {
      for await (const event of this.chat.ask(dto.question, dto.lang ?? 'pt')) {
        res.write(`data: ${JSON.stringify(event)}\n\n`)
      }
    } catch (error) {
      this.logger.error(error)
      const event = { type: 'error', message: 'Erro inesperado no serviço de IA.' }
      res.write(`data: ${JSON.stringify(event)}\n\n`)
    } finally {
      res.end()
    }
  }
}
