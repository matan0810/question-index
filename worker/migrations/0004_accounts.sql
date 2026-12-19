-- Accounts: a student signed in with Google, their sessions and their progress (issue #9).
-- Nothing names a person: a user is the SHA-256 of Google's id for them, and a session is
-- kept as the SHA-256 of its token. Append-only: a change is a new file.

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL
);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions (user);

-- A sign-in under way, between the address that sends the student to Google and the one
-- Google sends them back to: at most ten minutes.
CREATE TABLE sign_ins (
  state_hash TEXT PRIMARY KEY,
  verifier TEXT NOT NULL,
  back TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

-- A student's progress, by the names the site saves it under (shared/account.ts).
CREATE TABLE user_data (
  user TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user, name)
);
