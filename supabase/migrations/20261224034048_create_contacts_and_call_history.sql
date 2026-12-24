/*
# Create contacts and call history tables (single-tenant, no auth)

1. Plain-English explanation
   This app stores a personal phone book: saved people (contacts) and a log of
   calls made or received. There is no sign-in; the app is a single user's
   private phone book accessed with the anon key.

2. New Tables
   - `contacts`
     - `id` (uuid, primary key)
     - `name` (text, not null) - person's name
     - `phone` (text, not null) - phone number in typed format
     - `email` (text, nullable)
     - `company` (text, nullable)
     - `notes` (text, nullable)
     - `is_favorite` (boolean, default false)
     - `avatar_color` (text, default) - color used for the initials circle
     - `created_at` (timestamp)
   - `call_history`
     - `id` (uuid, primary key)
     - `contact_id` (uuid, nullable, references contacts on delete set null)
     - `name` (text, not null) - name or number displayed in the log
     - `phone` (text, not null)
     - `direction` (text: 'outgoing' | 'incoming' | 'missed')
     - `duration_seconds` (integer, default 0)
     - `created_at` (timestamp)

3. Modified Tables
   - none

4. Security
   - RLS enabled on both tables.
   - Policies allow `anon` + `authenticated` full CRUD because the app has no
     sign-in and the data is intentionally single-user/personal.
   - Explicit GRANTs for both roles so the Data API can reach the tables.
*/

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  company text,
  notes text,
  is_favorite boolean NOT NULL DEFAULT false,
  avatar_color text NOT NULL DEFAULT 'emerald',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS call_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  name text NOT NULL,
  phone text NOT NULL,
  direction text NOT NULL DEFAULT 'outgoing' CHECK (direction IN ('outgoing', 'incoming', 'missed')),
  duration_seconds integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_call_history_created_at ON call_history (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_call_history_contact ON call_history (contact_id);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_history ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON contacts TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON call_history TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_contacts" ON contacts;
CREATE POLICY "anon_select_contacts" ON contacts FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contacts" ON contacts;
CREATE POLICY "anon_insert_contacts" ON contacts FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_contacts" ON contacts;
CREATE POLICY "anon_update_contacts" ON contacts FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_contacts" ON contacts;
CREATE POLICY "anon_delete_contacts" ON contacts FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_call_history" ON call_history;
CREATE POLICY "anon_select_call_history" ON call_history FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_call_history" ON call_history;
CREATE POLICY "anon_insert_call_history" ON call_history FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_call_history" ON call_history;
CREATE POLICY "anon_update_call_history" ON call_history FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_call_history" ON call_history;
CREATE POLICY "anon_delete_call_history" ON call_history FOR DELETE
TO anon, authenticated USING (true);
