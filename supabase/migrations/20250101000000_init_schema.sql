-- Database Schema Migration for removebg Analytics & Admin Dashboard

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.user_sessions (
    session_id TEXT PRIMARY KEY,
    user_agent TEXT,
    device_type TEXT DEFAULT 'desktop',
    referrer TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_seen_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id TEXT REFERENCES public.user_sessions(session_id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    payload JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.active_presence (
    session_id TEXT PRIMARY KEY,
    page_path TEXT DEFAULT '/',
    last_ping TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.seo_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    domain TEXT DEFAULT 'removebg2.web.app',
    organic_score INT DEFAULT 0,
    indexed_pages INT DEFAULT 0,
    google_verified BOOLEAN DEFAULT FALSE,
    keywords_tracked JSONB DEFAULT '[]'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id TEXT,
    name TEXT,
    email TEXT,
    rating INT DEFAULT 5,
    feedback_type TEXT DEFAULT 'General Feedback',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.active_presence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert sessions" ON public.user_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update sessions" ON public.user_sessions FOR UPDATE USING (true);
CREATE POLICY "Allow public read sessions" ON public.user_sessions FOR SELECT USING (true);

CREATE POLICY "Allow public insert events" ON public.analytics_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read events" ON public.analytics_events FOR SELECT USING (true);

CREATE POLICY "Allow public presence upsert" ON public.active_presence FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow public read seo" ON public.seo_metrics FOR SELECT USING (true);
CREATE POLICY "Allow public write seo" ON public.seo_metrics FOR ALL USING (true);

CREATE POLICY "Allow public insert feedback" ON public.user_feedback FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read feedback" ON public.user_feedback FOR SELECT USING (true);
