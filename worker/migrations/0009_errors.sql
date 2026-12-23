-- Errors the site met on students' devices (issue #31): one row per error, counted by device.
-- Nothing about who met it. Append-only: a change is a new file.

CREATE TABLE errors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version TEXT NOT NULL,
  message TEXT NOT NULL,
  file TEXT NOT NULL,
  -- Where it was first met: the line and column, and the screen.
  at TEXT NOT NULL,
  screen TEXT NOT NULL,
  -- The different browsers it was met in, parted by commas.
  browsers TEXT NOT NULL,
  -- 1 when the whole screen fell on any device.
  crash INTEGER NOT NULL,
  devices INTEGER NOT NULL,
  first_at INTEGER NOT NULL,
  last_at INTEGER NOT NULL,
  UNIQUE (version, message, file)
);
