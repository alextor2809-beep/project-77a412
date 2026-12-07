CREATE TABLE public.legal_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), kind text NOT NULL CHECK (kind IN ('review', 'package')), contact text NOT NULL, comment text NOT NULL DEFAULT '', file_path text, file_name text, consent_version text NOT NULL DEFAULT '2026-12-07');
GRANT ALL ON public.legal_requests TO service_role;
ALTER TABLE public.legal_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX legal_requests_created_at_idx ON public.legal_requests (created_at DESC);
COMMENT ON TABLE public.legal_requests IS 'Private public-intake submissions; no browser SELECT, INSERT, UPDATE or DELETE grants. Validated server function writes only.';