-- Every course is for signed-in students (the owner, 2026-12-19): the courses 0006 left open
-- to everyone close to guests. A course published from now on starts the same way
-- (worker/publish.ts). Append-only: a change is a new file.

UPDATE courses SET access = 'signed-in' WHERE access = 'public';
