-- Add detailed traffic source, device, browser, and OS columns

ALTER TABLE public.user_sessions
ADD COLUMN IF NOT EXISTS device_type TEXT DEFAULT 'Desktop',
ADD COLUMN IF NOT EXISTS browser TEXT DEFAULT 'Chrome',
ADD COLUMN IF NOT EXISTS os TEXT DEFAULT 'Windows',
ADD COLUMN IF NOT EXISTS traffic_source TEXT DEFAULT 'Direct',
ADD COLUMN IF NOT EXISTS referrer_domain TEXT DEFAULT '';

ALTER TABLE public.analytics_events
ADD COLUMN IF NOT EXISTS device_type TEXT DEFAULT 'Desktop',
ADD COLUMN IF NOT EXISTS browser TEXT DEFAULT 'Chrome',
ADD COLUMN IF NOT EXISTS os TEXT DEFAULT 'Windows',
ADD COLUMN IF NOT EXISTS traffic_source TEXT DEFAULT 'Direct';
