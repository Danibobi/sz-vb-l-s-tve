CREATE TABLE IF NOT EXISTS consent_events (
  event_id UUID PRIMARY KEY,
  subject_hash CHAR(64) NOT NULL,
  consent_version TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('accepted', 'rejected', 'updated')),
  analytics BOOLEAN NOT NULL,
  marketing BOOLEAN NOT NULL,
  functional BOOLEAN NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS consent_events_recorded_at_idx
  ON consent_events (recorded_at);

CREATE INDEX IF NOT EXISTS consent_events_subject_hash_idx
  ON consent_events (subject_hash);

