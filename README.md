# Portfólio — Nathan Barros Miranda

[nbmiranda.github.io](https://nbmiranda.github.io)

Monorepo com as três partes do portfólio: o site em React, a API de domínio em
Laravel e o serviço de IA em NestJS. Tudo roda em free tier, tudo é público.

```
.                       React 18 + TypeScript + Vite   → GitHub Pages
├── apps/api-laravel    Laravel 13 + PostgreSQL + Pest → Render (Docker)
└── apps/ai-nest        NestJS 11 + pgvector + LLM     → Vercel (serverless)
```

## Site (raiz)

React + TypeScript, sem framework de UI: o tema preto/vermelho é CSS próprio e as
animações são Canvas 2D na mão.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc --noEmit && vite build
npm run preview
```

Variáveis (opcionais — veja `.env.example`):

| Variável       | Efeito quando vazia                                    |
|----------------|--------------------------------------------------------|
| `VITE_API_URL` | O site usa os dados estáticos de `src/data/profile.ts`  |
| `VITE_AI_URL`  | O chat RAG aparece desativado                           |

Deploy automático: `.github/workflows/deploy.yml` builda e publica no GitHub Pages
a cada push na `main`.

### Estrutura

```
src/
├── components/   seções da página (Hero, Sobre, Skills, IA, Arcade, Contato…)
├── games/        arcade: reflexo, Markov, Q-learning, neuroevolução
├── hooks/        loader, typewriter, partículas, reveal, scroll, magnético
├── lib/api.ts    clientes das duas APIs (ambas opcionais)
├── data/         conteúdo do site em um arquivo só
└── styles/       CSS global
```

## Arcade — IA que roda no seu navegador

Nenhum destes jogos gasta LLM: toda a inteligência é código próprio rodando no cliente.

| Jogo                | Técnica                                    | Onde aprende                            |
|---------------------|--------------------------------------------|------------------------------------------|
| Teste de reflexo    | Canvas 2D, partículas, colisão             | —                                        |
| Pedra/papel/tesoura | Cadeia de Markov de ordem 2                | `localStorage`                           |
| Jogo da velha       | Q-learning tabular (α 0.35 · γ 0.95)       | `localStorage` + Q-table coletiva na API |
| Snake               | MLP 8→12→3 + algoritmo genético            | `localStorage` (melhor genoma)           |

Números medidos: o agente de jogo da velha ganha ~80% contra jogador aleatório depois
de 20 mil partidas de self-play; a cobra sai de 3 para ~19 comidas em 60 gerações.

## Chat RAG

Seção **IA** do site → `POST /chat` no `apps/ai-nest` → embedding da pergunta →
5 trechos mais próximos no pgvector → LLM responde em streaming (SSE), citando as fontes.
A base de conhecimento é markdown versionado em `apps/ai-nest/src/knowledge/`.

## Segurança

- Nenhuma chave de API no front: os segredos vivem só nas variáveis de ambiente dos backends.
- CORS restrito ao domínio do site nos dois serviços.
- Throttle por IP em toda rota de escrita, teto diário de tokens no serviço de IA.
- A Q-table coletiva aceita no máximo 100 estados por request, com valores truncados e
  merge por média ponderada — um visitante sozinho não envenena a tabela.

## Licença

Código sob MIT. O conteúdo (textos, currículo, imagens) é do Nathan.
