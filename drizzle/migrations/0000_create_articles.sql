CREATE TABLE public.articles (
  id bigint PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text,
  meta_title text,
  meta_description text,
  html text,
  markdown text,
  header_image_url text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  publish_at timestamptz,
  published_at timestamptz,
  updated_at timestamptz,
  archived_at timestamptz,
  received_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX articles_published_idx ON public.articles (published_at DESC NULLS LAST, id DESC) WHERE status = 'published';

GRANT SELECT ON public.articles TO anon, authenticated;
GRANT ALL ON public.articles TO service_role;

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published articles" ON public.articles
  FOR SELECT TO anon, authenticated
  USING (status = 'published');