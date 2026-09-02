import type { Request, Response } from 'express'
import { createApp } from '../src/main'

let cached: import('express').Express | null = null

export default async function handler(req: Request, res: Response) {
  if (!cached) {
    const app = await createApp()
    await app.init()
    cached = app.getHttpAdapter().getInstance() as import('express').Express
  }

  return cached(req, res)
}
