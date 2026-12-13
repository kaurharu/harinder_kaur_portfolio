-- Harinder_Kaur's_Website database tables
-- Matches System Design Document, section 6

CREATE TABLE IF NOT EXISTS visitors (
  id           SERIAL PRIMARY KEY,
  visitor_key  UUID NOT NULL UNIQUE,
  visit_count  INTEGER NOT NULL DEFAULT 1,
  first_visit  TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_visit   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS employer_responses (
  id                 SERIAL PRIMARY KEY,
  anonymous_id       VARCHAR(10) UNIQUE CHECK (anonymous_id ~ '^EMP-[A-Z0-9]{6}$'),
  important_skills   TEXT CHECK (char_length(important_skills) <= 1000),
  aligned_skills     TEXT[],
  aligned_other      VARCHAR(150),
  skills_to_develop  TEXT CHECK (char_length(skills_to_develop) <= 1000),
  interested         BOOLEAN NOT NULL DEFAULT false,
  email              VARCHAR(254),
  role               VARCHAR(150),
  company            VARCHAR(150),
  duties             TEXT CHECK (char_length(duties) <= 2000),
  job_link           VARCHAR(500) CHECK (job_link LIKE 'https://%'),
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- FR-28: a response must contain something
  CONSTRAINT not_empty CHECK (
    interested OR num_nonnulls(important_skills, aligned_skills, aligned_other,
      skills_to_develop, email, role, company, duties, job_link) > 0
  ),

  -- FR-29: anonymous ID only when there is no email and no company
  CONSTRAINT anonymous_id_rule CHECK (
    (anonymous_id IS NOT NULL) = (email IS NULL AND company IS NULL)
  )
);
