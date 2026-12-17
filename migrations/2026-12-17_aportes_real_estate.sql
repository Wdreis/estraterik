-- Aportes por cliente + Real Estate (2026-12-17) — pedidos do Erik.

-- 1) De qual cliente veio cada aporte do mês (espelho de saidas_cliente).
CREATE TABLE IF NOT EXISTS aportes_cliente (
  id BIGSERIAL PRIMARY KEY,
  consultor_id INTEGER NOT NULL REFERENCES consultores(id),
  ano INTEGER NOT NULL,
  mes INTEGER NOT NULL,
  nome_cliente TEXT NOT NULL,
  valor NUMERIC NOT NULL DEFAULT 0,
  corretora TEXT,            -- 'BTG','XP','Outros','Internacional'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_aportes_cliente_periodo ON aportes_cliente(ano, mes, consultor_id);

-- 2) Saída com destino Real Estate (NULL = saída comum).
ALTER TABLE saidas_cliente ADD COLUMN IF NOT EXISTS destino TEXT;

-- 3) Ajustes do PL Real Estate que não passam por saída (saldo que já existia / resgate).
ALTER TABLE captacao_mensal ADD COLUMN IF NOT EXISTS re_aporte NUMERIC NOT NULL DEFAULT 0;
ALTER TABLE captacao_mensal ADD COLUMN IF NOT EXISTS re_resgate NUMERIC NOT NULL DEFAULT 0;
