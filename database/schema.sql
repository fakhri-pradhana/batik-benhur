-- Batik Benhur CMS schema (PostgreSQL / Neon)
-- Product, portfolio, testimonial and FAQ collections have independent rows.
-- Their `data` column preserves the current frontend contract while FAQs are
-- fully relational, including category/item ordering and a cascading FK.

CREATE TABLE IF NOT EXISTS cms_products (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_products_position_idx ON cms_products(position);

CREATE TABLE IF NOT EXISTS cms_portfolio (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_portfolio_position_idx ON cms_portfolio(position);

CREATE TABLE IF NOT EXISTS cms_testimonials (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_testimonials_position_idx ON cms_testimonials(position);

CREATE TABLE IF NOT EXISTS cms_faq_categories (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS cms_faq_items (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES cms_faq_categories(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_faq_items_category_position_idx
  ON cms_faq_items(category_id, position);

-- Named page/configuration sections can evolve without a single global CMS blob.
CREATE TABLE IF NOT EXISTS cms_content_sections (
  section_key TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Keep cms_images unchanged; image binary data remains in its dedicated table.

-- Optional one-time import from the former cms_store row. Run after creating
-- the tables if cms_store exists and contains the current CMS document.
DO $$
BEGIN
  IF to_regclass('public.cms_store') IS NOT NULL THEN
    INSERT INTO cms_products(id, data, position)
      SELECT x->>'id', x, ordinality::INTEGER - 1
      FROM cms_store s, jsonb_array_elements(s.payload->'products') WITH ORDINALITY AS t(x, ordinality)
      WHERE s.id = 'batik_benhur_cms' AND x->>'id' IS NOT NULL
      ON CONFLICT (id) DO NOTHING;
    INSERT INTO cms_portfolio(id, data, position)
      SELECT x->>'id', x, ordinality::INTEGER - 1
      FROM cms_store s, jsonb_array_elements(s.payload->'portfolio') WITH ORDINALITY AS t(x, ordinality)
      WHERE s.id = 'batik_benhur_cms' AND x->>'id' IS NOT NULL
      ON CONFLICT (id) DO NOTHING;
    INSERT INTO cms_testimonials(id, data, position)
      SELECT x->>'id', x, ordinality::INTEGER - 1
      FROM cms_store s, jsonb_array_elements(s.payload->'testimonials') WITH ORDINALITY AS t(x, ordinality)
      WHERE s.id = 'batik_benhur_cms' AND x->>'id' IS NOT NULL
      ON CONFLICT (id) DO NOTHING;
    INSERT INTO cms_faq_categories(id, label, position)
      SELECT x->>'id', x->>'label', ordinality::INTEGER - 1
      FROM cms_store s, jsonb_array_elements(s.payload->'faqs') WITH ORDINALITY AS t(x, ordinality)
      WHERE s.id = 'batik_benhur_cms' AND x->>'id' IS NOT NULL
      ON CONFLICT (id) DO NOTHING;
    INSERT INTO cms_faq_items(id, category_id, question, answer, position)
      SELECT i.item->>'id', c.x->>'id', i.item->>'question', i.item->>'answer', i.ordinality::INTEGER - 1
      FROM cms_store s,
        jsonb_array_elements(s.payload->'faqs') AS c(x),
        jsonb_array_elements(c.x->'items') WITH ORDINALITY AS i(i, ordinality)
      WHERE s.id = 'batik_benhur_cms' AND c.x->>'id' IS NOT NULL AND i.item->>'id' IS NOT NULL
      ON CONFLICT (id) DO NOTHING;
    INSERT INTO cms_content_sections(section_key, data)
      SELECT k, s.payload->k
      FROM cms_store s
      CROSS JOIN (VALUES ('site'), ('homePage'), ('customUniformPage'), ('masterData')) AS keys(k)
      WHERE s.id = 'batik_benhur_cms' AND s.payload ? k
      ON CONFLICT (section_key) DO NOTHING;
  END IF;
END $$;
