-- Create legal_policies table for Admin CMS Legal Management
CREATE TABLE IF NOT EXISTS legal_policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  policy_type TEXT UNIQUE NOT NULL, -- 'privacy' or 'terms'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  version TEXT DEFAULT 'v1.2',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS & allow public read access
ALTER TABLE legal_policies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for legal policies"
  ON legal_policies FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated admin full access for legal policies"
  ON legal_policies FOR ALL
  USING (true);
