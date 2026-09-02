-- Executar uma vez no Postgres (Neon free tier já oferece a extensão).
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id         BIGSERIAL PRIMARY KEY,
    content    TEXT        NOT NULL,
    metadata   JSONB       NOT NULL DEFAULT '{}'::jsonb,
    embedding  vector(768) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- HNSW com distância de cosseno: o mesmo operador (<=>) usado na query
CREATE INDEX IF NOT EXISTS documents_embedding_idx
    ON documents USING hnsw (embedding vector_cosine_ops);

-- consumo diário de tokens, pra cortar abuso antes de estourar o free tier
CREATE TABLE IF NOT EXISTS usage_daily (
    day    DATE   PRIMARY KEY,
    tokens BIGINT NOT NULL DEFAULT 0
);
