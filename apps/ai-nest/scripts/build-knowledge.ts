import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const DIR = join(__dirname, '..', 'src', 'knowledge')

type Chunk = { source: string; title: string | null; section: string | null; content: string }

function chunk(raw: string, source: string): Chunk[] {
  const title = raw.match(/^# (.+)$/m)?.[1] ?? null

  return raw
    .split(/\n(?=#{1,3} )/g)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((section) => {
      const heading = section.match(/^#{1,3} (.+)$/m)?.[1] ?? null
      const prefix = title && heading !== title ? `${title} — ${heading ?? ''}\n` : ''

      return { source, title, section: heading, content: prefix + section }
    })
}

async function main() {
  const files = (await readdir(DIR)).filter((f) => f.endsWith('.md')).sort()
  const chunks: Chunk[] = []

  for (const file of files) {
    chunks.push(...chunk(await readFile(join(DIR, file), 'utf8'), file))
  }

  const body = `export type Chunk = { source: string; title: string | null; section: string | null; content: string }

export const chunks: Chunk[] = ${JSON.stringify(chunks, null, 2)}
`

  await writeFile(join(DIR, 'generated.ts'), body)
  console.log(`${files.length} arquivos → ${chunks.length} trechos em src/knowledge/generated.ts`)
}

void main()
