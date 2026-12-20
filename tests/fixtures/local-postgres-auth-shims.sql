-- CI-ONLY: minimal Auth schema shims for an isolated PostgreSQL contract fixture.
-- NOT a provider installer, not Supabase/JWT acceptance, and never run against fqcb.
\set ON_ERROR_STOP on
DO $$ BEGIN
 IF current_database() <> 'multieditor_contract_fixture' THEN RAISE EXCEPTION 'CI fixture database required'; END IF;
 IF EXISTS(SELECT 1 FROM pg_namespace WHERE nspname='auth') THEN RAISE EXCEPTION 'Refuse an existing Auth schema'; END IF;
END $$;
CREATE ROLE anon NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
CREATE ROLE authenticated NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
CREATE SCHEMA extensions;
CREATE EXTENSION pgcrypto WITH SCHEMA extensions;
CREATE SCHEMA auth;
CREATE TABLE auth.users(id uuid PRIMARY KEY,email text,email_confirmed_at timestamptz,is_anonymous boolean default false);
CREATE TABLE auth.sessions(id uuid PRIMARY KEY,user_id uuid NOT NULL REFERENCES auth.users(id),not_after timestamptz);
CREATE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql STABLE SET search_path='' AS $$ SELECT COALESCE(NULLIF(current_setting('request.jwt.claims',true),'')::jsonb,'{}'::jsonb) $$;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE SET search_path='' AS $$ SELECT NULLIF(auth.jwt()->>'sub','')::uuid $$;
-- No users/sessions are seeded. These functions do not verify JWT signatures.
