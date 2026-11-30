-- Database Schema for removebg Analytics & Admin Dashboard

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. User Sessions Table (Track total unique visitors & metadata)
CREATE TABLE IF NOT EXISTS public.user_sessions (
    session_id TEXT PRIMARY KEY,
    device_id VARCHAR(255),
    user_agent TEXT,
    device_type TEXT DEFAULT 'desktop',
    referrer TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_seen_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Analytics Events Table (Track background removals, downloads, bulk exports)
CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id TEXT REFERENCES public.user_sessions(session_id) ON DELETE SET NULL,
    event_type TEXT NOT NULL, -- 'single_bg_removed', 'bulk_zip_exported', 'image_downloaded', 'preset_color_applied'
    payload JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Active Presence Table (Track live active online users in real-time)
CREATE TABLE IF NOT EXISTS public.active_presence (
    session_id TEXT PRIMARY KEY,
    device_id VARCHAR(255),
    page_path TEXT DEFAULT '/',
    last_ping TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_device_id ON public.user_sessions(device_id);
CREATE INDEX IF NOT EXISTS idx_active_presence_device_id ON public.active_presence(device_id);

-- 5. SEO Metrics Table (Track SEO scores, keyword rankings, indexing progress)
CREATE TABLE IF NOT EXISTS public.seo_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    domain TEXT DEFAULT 'removebg2.web.app',
    organic_score INT DEFAULT 0,
    indexed_pages INT DEFAULT 0,
    google_verified BOOLEAN DEFAULT FALSE,
    keywords_tracked JSONB DEFAULT '[]'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. User Feedback Table (Track ratings & feedback from website visitors)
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

-- Row Level Security (RLS) Configuration
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.active_presence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_feedback ENABLE ROW LEVEL SECURITY;

-- Allow anonymous visitors to log sessions, heartbeats, events, and feedback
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
