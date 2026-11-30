-- Enable Supabase Realtime Postgres Changes Publication for analytics_events, active_presence, and user_sessions
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    CREATE PUBLICATION supabase_realtime;
  END IF;
END $$;

ALTER PUBLICATION supabase_realtime ADD TABLE analytics_events;
ALTER PUBLICATION supabase_realtime ADD TABLE active_presence;
ALTER PUBLICATION supabase_realtime ADD TABLE user_sessions;
