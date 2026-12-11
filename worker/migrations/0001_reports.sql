-- Students' reports of mistakes in questions, and the counters behind the rate limits.
-- Append-only: a change is a new file.

CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course TEXT NOT NULL,
  question TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('topic', 'typo', 'answer', 'other')),
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  -- Set once the daily workflow has put the report in an issue.
  delivered_at INTEGER
);
CREATE INDEX reports_new ON reports (delivered_at);

CREATE TABLE counters (
  -- What is counted and the SHA-256 of whose: never an address in clear.
  key TEXT PRIMARY KEY,
  until INTEGER NOT NULL,
  count INTEGER NOT NULL
);
