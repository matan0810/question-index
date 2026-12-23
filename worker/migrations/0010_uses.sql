-- How much the site is used (issue #31): for each day and thing, how many devices. Sums only;
-- nothing about who. Append-only: a change is a new file.

CREATE TABLE uses (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  devices INTEGER NOT NULL,
  PRIMARY KEY (day, event)
) WITHOUT ROWID;
