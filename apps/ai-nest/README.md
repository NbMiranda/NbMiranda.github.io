# portfolio-ai — NestJS

Serviço que responde perguntas sobre o Nathan usando um LLM (**Gemini** ou **Groq**)
com contexto recuperado da base de conhecimento. Resposta em streaming por SSE.

## Ligando em 3 passos (sem banco de dados)

```bash
cd apps/ai-nest
npm install
cp .env.example .env
```

Pegue uma chave gratuita e cole no `.env`:

| Provedor | Onde pegar | Variável |
|----------|------------|----------|
| **Gemini** (padrão) | aistudio.google.com/apikey | `GEMINI_API_KEY` |
| **Groq** | console.groq.com/keys | `GROQ_API_KEY` + `LLM_PROVIDER=groq` |

```bash
npm run check:key          # valida a chave e sugere um modelo que funcione
npm run build && npm run start:prod
curl localhost:3000/health
```

> **Modelo importa.** Nem todo modelo do catálogo atende toda conta: o mesmo
> projeto pode responder `200` em `gemini-3.5-flash` e `404` em `gemini-2.5-flash`.
> `npm run check:key` testa e diz quais funcionam.
>
> Nos modelos Gemini 3.x o raciocínio consome o mesmo orçamento de `maxOutputTokens`,
> então o serviço envia `thinkingConfig.thinkingBudget = 0` — sem isso a resposta
> volta vazia com `finishReason: MAX_TOKENS`.

O `/health` diz exatamente o que está ativo:

```json
{
  "llm": { "provider": "gemini", "model": "gemini-2.0-flash", "configured": true },
  "retrieval": "base local (sem banco)"
}
```

`configured: false` significa que falta a chave — é o único motivo do chat recusar.

Depois, no site (raiz do repositório), aponte o front para o serviço:

```bash
# .env
VITE_AI_URL=http://localhost:3000     # ou a URL do deploy
```

Sem essa variável o site continua funcionando: o chat responde pela base local
do próprio navegador, sem LLM.

## Dois modos de recuperação

| `DATABASE_URL` | Como busca | Precisa de |
|----------------|------------|------------|
| vazio (padrão) | **BM25 em memória** sobre `src/knowledge/*.md` | nada |
| preenchido | **pgvector**, busca vetorial | Postgres + `schema.sql` + `npm run ingest` |

Para uma base de algumas dezenas de parágrafos os dois entregam praticamente a
mesma recuperação. O modo com banco existe para quando a base crescer. Se o
banco cair, o serviço volta sozinho para a base local em vez de derrubar o chat.

## Base de conhecimento

Markdown em `src/knowledge/`. Editou? `npm run build` já regenera o índice
(`npm run knowledge:build` roda antes do compilador). Com pgvector, rode também
`npm run ingest`.

## Deploy (Vercel, free)

1. Import do repositório, root directory `apps/ai-nest`.
2. Variáveis de ambiente: `GEMINI_API_KEY` (ou `GROQ_API_KEY`) e
   `CORS_ALLOWED_ORIGINS=https://nbmiranda.github.io`.
3. `vercel.json` já roteia tudo para o handler serverless em `api/index.ts`.

## Proteções (endpoint de LLM público)

| Risco | Mitigação |
|-------|-----------|
| Abuso por volume | 10 mensagens / 10 min por IP (`@nestjs/throttler`) |
| Estouro de cota | Teto diário de tokens (`DAILY_TOKEN_BUDGET`) |
| Resposta gigante | `MAX_OUTPUT_TOKENS` por request |
| Pergunta gigante | Validação: 400 caracteres |
| Prompt injection | System prompt trata os trechos como dados, nunca como instruções |
| Chamada de outra origem | CORS restrito a `CORS_ALLOWED_ORIGINS` |
| Vazamento de chave | Chave só no servidor — nunca em `VITE_*` |
