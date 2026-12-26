CREATE TABLE IF NOT EXISTS projects (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  tags        TEXT[] NOT NULL DEFAULT '{}',
  category    TEXT NOT NULL DEFAULT 'Other',
  repo_url    TEXT NOT NULL DEFAULT '',
  live_url    TEXT NOT NULL DEFAULT '',
  impact      TEXT[] NOT NULL DEFAULT '{}',
  icon        TEXT NOT NULL DEFAULT 'Code2'
);

CREATE TABLE IF NOT EXISTS journey (
  id          SERIAL PRIMARY KEY,
  role        TEXT NOT NULL,
  company     TEXT NOT NULL,
  location    TEXT NOT NULL DEFAULT '',
  duration    TEXT NOT NULL DEFAULT '',
  description TEXT[] NOT NULL DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS education (
  id          SERIAL PRIMARY KEY,
  degree      TEXT NOT NULL,
  institution TEXT NOT NULL,
  duration    TEXT NOT NULL DEFAULT '',
  details     TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS insights (
  id    SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  date  TEXT NOT NULL DEFAULT '',
  tag   TEXT NOT NULL DEFAULT '',
  url   TEXT NOT NULL DEFAULT ''
);
