-- Grant full table permissions to anon, authenticated, and service_role
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- Enable RLS and add permissive policies for all telemetry & admin tables
ALTER TABLE IF EXISTS user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS active_presence ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS user_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS admin_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS admin_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS seo_metrics ENABLE ROW LEVEL SECURITY;

-- Create permissive public policies
DROP POLICY IF EXISTS "Public access to user_sessions" ON user_sessions;
CREATE POLICY "Public access to user_sessions" ON user_sessions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to active_presence" ON active_presence;
CREATE POLICY "Public access to active_presence" ON active_presence FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to analytics_events" ON analytics_events;
CREATE POLICY "Public access to analytics_events" ON analytics_events FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to user_feedback" ON user_feedback;
CREATE POLICY "Public access to user_feedback" ON user_feedback FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to admin_users" ON admin_users;
CREATE POLICY "Public access to admin_users" ON admin_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to admin_enquiries" ON admin_enquiries;
CREATE POLICY "Public access to admin_enquiries" ON admin_enquiries FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to admin_subscriptions" ON admin_subscriptions;
CREATE POLICY "Public access to admin_subscriptions" ON admin_subscriptions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to seo_metrics" ON seo_metrics;
CREATE POLICY "Public access to seo_metrics" ON seo_metrics FOR ALL USING (true) WITH CHECK (true);
