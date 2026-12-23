-- The one-time code a finished sign-in hands the site in its address, which the site trades
-- for the session with `POST /auth/session` (issue #25): the session token itself never
-- travels in an address. Kept as its keyed hash, for two minutes and one use,
-- and only for the browser that began the sign-in: `device` is the SHA-256 of a random secret
-- that browser keeps and shows with the code.
-- Append-only: a change is a new file.

CREATE TABLE sign_in_codes (
  code_hash TEXT PRIMARY KEY,
  user TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  back TEXT NOT NULL,
  device TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX sign_in_codes_user ON sign_in_codes (user);
ALTER TABLE sign_ins ADD COLUMN device TEXT NOT NULL DEFAULT '';
