CREATE TABLE IF NOT EXISTS course (
  cid SERIAL PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  title VARCHAR(150) NOT NULL,
  crhr INTEGER NOT NULL CHECK (crhr BETWEEN 1 AND 6),
  semester INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 12)
);

INSERT INTO course (code, title, crhr, semester)
VALUES
  ('CSC101', 'Programming Fundamentals', 3, 1),
  ('CSC102', 'Object Oriented Programming', 3, 2),
  ('CSC201', 'Data Structures and Algorithms', 3, 3),
  ('CSC202', 'Database Systems', 3, 4),
  ('CSC301', 'Design and Analysis of Algorithms', 3, 5)
ON CONFLICT (code) DO NOTHING;
