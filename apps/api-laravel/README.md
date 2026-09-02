# portfolio-api — Laravel

API de domínio do portfólio ([nbmiranda.github.io](https://nbmiranda.github.io)).
Sem IA aqui: perfil, projetos do GitHub, formulário de contato, contador de visitas
e a **Q-table coletiva** do jogo da velha do arcade.

Stack: Laravel 13 · PHP 8.4 · PostgreSQL · Pest · Docker.

## Endpoints

| Método | Rota                | O que faz                                                     | Throttle |
|--------|---------------------|---------------------------------------------------------------|----------|
| GET    | `/api/profile`      | Perfil e stack em JSON                                        | —        |
| GET    | `/api/projects`     | Repositórios públicos do GitHub (cache de 6h, forks fora)     | —        |
| GET    | `/api/stats`        | Contadores do site                                            | —        |
| POST   | `/api/stats/visit`  | Incrementa visitas                                            | 30/min   |
| POST   | `/api/contact`      | Valida, grava e envia o recado por e-mail (honeypot `website`) | 5/min    |
| GET    | `/api/qtable`       | Q-table coletiva do jogo da velha (top 6000 estados)          | —        |
| POST   | `/api/qtable/merge` | Mescla os deltas de treino de um visitante                    | 20/min   |

### Q-table coletiva

Cada visitante treina o agente **no próprio navegador** e envia no máximo 100 estados
por request. O merge é média ponderada por número de visitas, e todo valor de Q é
truncado em `[-1, 1]` — um cliente malicioso não consegue envenenar a tabela sozinho.
Estado é uma string de 9 caracteres em `[xo.]`.

## Rodando local

```bash
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

Sem PHP na máquina? Tudo roda em container:

```bash
docker build -t portfolio-api .
docker run --rm -p 8080:8080 --env-file .env portfolio-api
```

## Testes

```bash
vendor/bin/pest
# ou, sem PHP local:
docker run --rm -v "$PWD":/app -w /app php:8.4-cli php vendor/bin/pest
```

## Deploy (Render, free tier)

1. New → Web Service → aponta pro repositório, runtime **Docker**.
2. Variáveis: `APP_KEY`, `DB_*` (Postgres do Neon), `MAIL_*`, `MAIL_CONTACT_TO`,
   `CORS_ALLOWED_ORIGINS=https://nbmiranda.github.io`.
3. O free tier dorme após 15 min sem tráfego — o front usa dados estáticos como
   fallback e hidrata quando a API acorda, então nada quebra no cold start.

## Segurança

- Nenhuma chave no repositório: tudo em variável de ambiente.
- CORS restrito às origens de `CORS_ALLOWED_ORIGINS`.
- Toda rota de escrita tem throttle por IP.
