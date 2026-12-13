CREATE TABLE IF NOT EXISTS cms_images (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

CREATE TABLE IF NOT EXISTS cms_content_sections (
  section_key TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
