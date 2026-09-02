import 'dotenv/config'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Pool } from 'pg'

const KNOWLEDGE_DIR = join(__dirname, '..', 'src', 'knowledge')
const MAX_CHARS = 1800
const OVERLAP = 200

type Chunk = { content: string; source: string; section: string | null }

function chunkMarkdown(raw: string, source: string): Chunk[] {
  const sections = raw.split(/\n(?=#{1,3} )/g)
  const chunks: Chunk[] = []

  for (const section of sections) {
    const trimmed = section.trim()
    if (!trimmed) continue

    const heading = trimmed.match(/^#{1,3} (.+)$/m)?.[1] ?? null

    if (trimmed.length <= MAX_CHARS) {
      chunks.push({ content: trimmed, source, section: heading })
      continue
    }

    for (let start = 0; start < trimmed.length; start += MAX_CHARS - OVERLAP) {
      const content = trimmed.slice(start, start + MAX_CHARS).trim()
      if (content) chunks.push({ content, source, section: heading })
    }
  }

  return chunks
}

async function embed(text: string): Promise<number[]> {
  const model = process.env.EMBEDDING_MODEL ?? 'text-embedding-004'
  const key = process.env.GEMINI_API_KEY

  if (!key) throw new Error('GEMINI_API_KEY não configurada')

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${key}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model: `models/${model}`, content: { parts: [{ text }] } }),
    },
  )

  if (!res.ok) throw new Error(`Embedding falhou (${res.status}): ${await res.text()}`)

  const json = (await res.json()) as { embedding: { values: number[] } }
  return json.embedding.values
}

async function main() {
  const files = (await readdir(KNOWLEDGE_DIR)).filter((f) => f.endsWith('.md')).sort()
  const chunks: Chunk[] = []

  for (const file of files) {
    const raw = await readFile(join(KNOWLEDGE_DIR, file), 'utf8')
    chunks.push(...chunkMarkdown(raw, file))
  }

  console.log(`${files.length} arquivos → ${chunks.length} chunks`)

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  })

  const client = await pool.connect()

  try {
    await client.query('BEGIN')
    await client.query('DELETE FROM documents')

    for (const [i, chunk] of chunks.entries()) {
      const vector = await embed(chunk.content)

      await client.query(
        `INSERT INTO documents (content, metadata, embedding)
              VALUES ($1, $2::jsonb, $3::vector)`,
        [
          chunk.content,
          JSON.stringify({ source: chunk.source, section: chunk.section }),
          JSON.stringify(vector),
        ],
      )

      process.stdout.write(`\r  ${i + 1}/${chunks.length} embedados`)
    }

    await client.query('COMMIT')
    console.log('\nIngest concluído.')
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
    await pool.end()
  }
}

void main().catch((error) => {
  console.error(error)
  process.exit(1)
})
