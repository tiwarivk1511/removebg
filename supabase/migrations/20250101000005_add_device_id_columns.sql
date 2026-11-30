-- Add device_id column to user_sessions and active_presence if not present
ALTER TABLE IF EXISTS user_sessions ADD COLUMN IF NOT EXISTS device_id VARCHAR(255);
ALTER TABLE IF EXISTS active_presence ADD COLUMN IF NOT EXISTS device_id VARCHAR(255);

-- Create index on device_id for fast DISTINCT queries
CREATE INDEX IF NOT EXISTS idx_user_sessions_device_id ON user_sessions(device_id);
CREATE INDEX IF NOT EXISTS idx_active_presence_device_id ON active_presence(device_id);
