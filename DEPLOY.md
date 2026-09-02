# Colocar no ar

Três serviços independentes. O site funciona sozinho — os backends são opcionais
e podem entrar depois, um de cada vez.

## Onde fica cada `.env`

| Arquivo | Para quê | Pode ter chave secreta? |
|---------|----------|-------------------------|
| `/.env` | front (Vite) — só URLs | **Não.** Tudo que começa com `VITE_` vai para o bundle público |
| `/apps/ai-nest/.env` | serviço de IA — chave do LLM | Sim, fica só no servidor |
| `/apps/api-laravel/.env` | API Laravel — banco, e-mail | Sim, fica só no servidor |

Os três estão no `.gitignore`. Em produção não se sobe arquivo `.env`: os mesmos
valores vão no painel de variáveis de ambiente da hospedagem.

## 1. Site (GitHub Pages) — 2 min

Já configurado em `.github/workflows/deploy.yml`. Basta:

```bash
git push origin main
```

Em **Settings → Pages**, escolha **Source: GitHub Actions**. O site sobe em
`https://nbmiranda.github.io`.

## 2. Serviço de IA (Vercel) — 10 min

Precisa de uma chave de LLM gratuita:

- **Gemini**: aistudio.google.com/apikey
- **Groq**: console.groq.com/keys

Rode `npm run check:key` depois de colar a chave: ele testa a geração de verdade
e, se o modelo configurado não atender sua conta, diz quais atendem.

Local, para testar antes:

```bash
cd apps/ai-nest
cp .env.example .env        # cole GEMINI_API_KEY ou GROQ_API_KEY
npm install && npm run build && npm run start:prod
curl localhost:3000/health  # "configured": true significa que a chave foi aceita
```

Deploy: vercel.com → Add New Project → importe o repositório →
**Root Directory: `apps/ai-nest`** → em Environment Variables coloque
`GEMINI_API_KEY` (ou `GROQ_API_KEY`) e
`CORS_ALLOWED_ORIGINS=https://nbmiranda.github.io`.

Depois, na raiz do projeto, aponte o site para ele e faça push:

```bash
# .env
VITE_AI_URL=https://SEU-PROJETO.vercel.app
```

Sem essa variável o chat continua respondendo pela base local do navegador.

## 3. API Laravel (Render) — 15 min, opcional

```bash
cd apps/api-laravel
docker run --rm -v "$PWD":/app -w /app composer:2 install
```

render.com → New → Web Service → **Runtime: Docker**, root
`apps/api-laravel`. Variáveis: `APP_KEY` (gere com `php artisan key:generate --show`),
`DB_*` de um Postgres gratuito (neon.tech), `MAIL_CONTACT_TO` e
`CORS_ALLOWED_ORIGINS=https://nbmiranda.github.io`.

Na raiz: `VITE_API_URL=https://sua-api.onrender.com`.

O free tier dorme depois de 15 min ocioso. O site trata isso: usa os dados
locais e só troca pelos da API quando ela responde.

## Como saber se está tudo de pé

| Endereço | O que confirma |
|----------|----------------|
| `https://nbmiranda.github.io` | site publicado |
| `SEU-PROJETO.vercel.app/health` | provedor de LLM, modelo e modo de busca |
| `sua-api.onrender.com/api/profile` | API respondendo |

No site, o balão de chat mostra `RAG · streaming` quando está falando com o
serviço, e `base local` quando está respondendo sozinho.
