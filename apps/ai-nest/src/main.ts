import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

const origins = (process.env.CORS_ALLOWED_ORIGINS ?? 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

export async function createApp() {
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn', 'log'] })

  app.enableCors({ origin: origins, methods: ['POST', 'GET', 'OPTIONS'] })
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  )

  return app
}

async function bootstrap() {
  const app = await createApp()
  await app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0')
}

if (require.main === module) {
  void bootstrap()
}
