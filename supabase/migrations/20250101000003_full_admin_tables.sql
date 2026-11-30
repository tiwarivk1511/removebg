-- Create Admin Team Users, Enquiries, and Subscriptions Tables

CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'Admin', -- 'Super Admin', 'Admin', 'Manager', 'Analyst'
    phone TEXT,
    active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id TEXT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT DEFAULT 'Enterprise Inquiry',
    message TEXT NOT NULL,
    status TEXT DEFAULT 'New', -- 'New', 'In Progress', 'Contacted', 'Resolved'
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    plan TEXT DEFAULT 'Enterprise 8K', -- 'Free', 'Pro Studio', 'Enterprise 8K'
    monthly_quota INT DEFAULT 5000,
    usage_count INT DEFAULT 120,
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read admin_users" ON public.admin_users FOR SELECT USING (true);
CREATE POLICY "Allow public write admin_users" ON public.admin_users FOR ALL USING (true);

CREATE POLICY "Allow public insert enquiries" ON public.admin_enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read enquiries" ON public.admin_enquiries FOR SELECT USING (true);
CREATE POLICY "Allow public update enquiries" ON public.admin_enquiries FOR UPDATE USING (true);
CREATE POLICY "Allow public delete enquiries" ON public.admin_enquiries FOR DELETE USING (true);

CREATE POLICY "Allow public read subscriptions" ON public.admin_subscriptions FOR SELECT USING (true);
CREATE POLICY "Allow public write subscriptions" ON public.admin_subscriptions FOR ALL USING (true);

-- Insert Initial Super Admin if empty
INSERT INTO public.admin_users (name, email, role, active)
VALUES (
    'HyperLogics Super Admin',
    'hyperlogicsinfotech@gmail.com',
    'Super Admin',
    TRUE
) ON CONFLICT (email) DO NOTHING;
