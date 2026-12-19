-- When an account was last used (opened signed in, or saved to), so that one left idle for
-- 24 months is deleted on its own (worker/src/cleanup.ts). Append-only: a change is a new file.

ALTER TABLE users ADD COLUMN last_seen_at INTEGER NOT NULL DEFAULT 0;
UPDATE users SET last_seen_at = created_at;
CREATE INDEX users_last_seen ON users (last_seen_at);

-- Every time-based deletion reads by these.
CREATE INDEX reports_created ON reports (created_at);
CREATE INDEX counters_until ON counters (until);
CREATE INDEX sessions_expires ON sessions (expires_at);
CREATE INDEX sign_ins_created ON sign_ins (created_at);
