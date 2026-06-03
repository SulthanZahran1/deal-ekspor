-- Run this in Supabase SQL Editor (Dashboard → SQL Editor → New query)

DROP TABLE IF EXISTS contact_logs;
DROP TABLE IF EXISTS deals;

CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_name TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  commodity TEXT NOT NULL DEFAULT '',
  stage INTEGER NOT NULL CHECK (stage BETWEEN 1 AND 7),
  harga_nego TEXT NOT NULL DEFAULT '',
  itpc_notes TEXT NOT NULL DEFAULT '',
  contact_method TEXT NOT NULL DEFAULT 'email' CHECK (contact_method IN ('wa', 'email')),
  last_contact TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE contact_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER deals_updated_at
  BEFORE UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow all deals" ON deals;
DROP POLICY IF EXISTS "allow all contact_logs" ON contact_logs;

CREATE POLICY "allow all deals" ON deals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow all contact_logs" ON contact_logs FOR ALL USING (true) WITH CHECK (true);
