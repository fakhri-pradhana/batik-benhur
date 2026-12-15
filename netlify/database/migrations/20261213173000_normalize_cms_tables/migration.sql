-- Normalized CMS schema (no JSONB blobs; every field has its own column/table)

-- 1. Drop old JSONB-based cms_products / cms_portfolio / cms_testimonials / cms_content_sections
DROP TABLE IF EXISTS cms_product_variants CASCADE;
DROP TABLE IF EXISTS cms_product_sizes CASCADE;
DROP TABLE IF EXISTS cms_product_images CASCADE;
DROP TABLE IF EXISTS cms_products CASCADE;

DROP TABLE IF EXISTS cms_portfolio_tags CASCADE;
DROP TABLE IF EXISTS cms_portfolio_colors CASCADE;
DROP TABLE IF EXISTS cms_portfolio CASCADE;

DROP TABLE IF EXISTS cms_testimonials CASCADE;
DROP TABLE IF EXISTS cms_content_sections CASCADE;

-- 2. Master Data tables
CREATE TABLE IF NOT EXISTS cms_categories (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  cta_label TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_badges (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  tone TEXT NOT NULL DEFAULT 'gold',
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_size_presets (
  name TEXT PRIMARY KEY,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_client_types (
  name TEXT PRIMARY KEY,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_uniform_colors (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  hex TEXT NOT NULL,
  motif_stroke TEXT NOT NULL,
  accent_color TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_uniform_deadlines (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- 3. Products & child tables
CREATE TABLE IF NOT EXISTS cms_products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  category_id TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  shopee_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  badge_id TEXT,
  created_at TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_products_position_idx ON cms_products(position);

CREATE TABLE IF NOT EXISTS cms_product_images (
  id SERIAL PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES cms_products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_product_sizes (
  id SERIAL PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES cms_products(id) ON DELETE CASCADE,
  size_label TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_product_variants (
  id SERIAL PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES cms_products(id) ON DELETE CASCADE,
  variant_name TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- 4. Portfolio & child tables
CREATE TABLE IF NOT EXISTS cms_portfolio (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL,
  client_type TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0,
  motif TEXT NOT NULL DEFAULT '',
  material TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_portfolio_position_idx ON cms_portfolio(position);

CREATE TABLE IF NOT EXISTS cms_portfolio_colors (
  id SERIAL PRIMARY KEY,
  portfolio_id TEXT NOT NULL REFERENCES cms_portfolio(id) ON DELETE CASCADE,
  hex TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cms_portfolio_tags (
  id SERIAL PRIMARY KEY,
  portfolio_id TEXT NOT NULL REFERENCES cms_portfolio(id) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- 5. Testimonials
CREATE TABLE IF NOT EXISTS cms_testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  type TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5,
  text TEXT NOT NULL,
  avatar TEXT NOT NULL,
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cms_testimonials_position_idx ON cms_testimonials(position);

-- 6. Site Settings
CREATE TABLE IF NOT EXISTS cms_site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  email TEXT NOT NULL,
  instagram TEXT NOT NULL,
  shopee TEXT NOT NULL,
  address TEXT NOT NULL,
  operational_hours TEXT NOT NULL,
  wa_template_general TEXT NOT NULL,
  wa_template_uniform TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. HomePage Sections & List Items
CREATE TABLE IF NOT EXISTS cms_homepage_sections (
  id TEXT PRIMARY KEY DEFAULT 'default',
  hero_label TEXT NOT NULL,
  hero_headline_prefix_1 TEXT NOT NULL,
  hero_headline_highlight_1 TEXT NOT NULL,
  hero_headline_prefix_2 TEXT NOT NULL,
  hero_headline_highlight_2 TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_primary_cta TEXT NOT NULL,
  hero_secondary_cta TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  category_label TEXT NOT NULL,
  category_title TEXT NOT NULL,
  featured_label TEXT NOT NULL,
  featured_title TEXT NOT NULL,
  featured_subtitle TEXT NOT NULL,
  featured_link_text TEXT NOT NULL,
  custom_label TEXT NOT NULL,
  custom_title TEXT NOT NULL,
  custom_description TEXT NOT NULL,
  custom_cta_text TEXT NOT NULL,
  custom_secondary_cta_text TEXT NOT NULL,
  process_label TEXT NOT NULL,
  process_title TEXT NOT NULL,
  process_cta_text TEXT NOT NULL,
  why_label TEXT NOT NULL,
  why_title TEXT NOT NULL,
  portfolio_label TEXT NOT NULL,
  portfolio_title TEXT NOT NULL,
  portfolio_note TEXT NOT NULL,
  portfolio_show BOOLEAN NOT NULL DEFAULT TRUE,
  faq_label TEXT NOT NULL,
  faq_title TEXT NOT NULL,
  final_cta_label TEXT NOT NULL,
  final_cta_title TEXT NOT NULL,
  final_cta_description TEXT NOT NULL,
  final_cta_primary_text TEXT NOT NULL,
  final_cta_secondary_text TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cms_homepage_list_items (
  id SERIAL PRIMARY KEY,
  group_key TEXT NOT NULL,
  item_no TEXT,
  title TEXT,
  description TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- 8. Custom Uniform Page Sections & List Items
CREATE TABLE IF NOT EXISTS cms_custom_uniform_sections (
  id TEXT PRIMARY KEY DEFAULT 'default',
  hero_label TEXT NOT NULL,
  hero_title TEXT NOT NULL,
  hero_description TEXT NOT NULL,
  hero_cta_text TEXT NOT NULL,
  config_title TEXT NOT NULL,
  config_subtitle TEXT NOT NULL,
  config_disclaimer TEXT NOT NULL,
  config_submit_text TEXT NOT NULL,
  config_reset_text TEXT NOT NULL,
  process_label TEXT NOT NULL,
  process_title TEXT NOT NULL,
  portfolio_label TEXT NOT NULL,
  portfolio_title TEXT NOT NULL,
  portfolio_note TEXT NOT NULL,
  portfolio_show BOOLEAN NOT NULL DEFAULT TRUE,
  form_label TEXT NOT NULL,
  form_title TEXT NOT NULL,
  form_subtitle TEXT NOT NULL,
  form_submit_text TEXT NOT NULL,
  form_success_title TEXT NOT NULL,
  form_success_message TEXT NOT NULL,
  faq_label TEXT NOT NULL,
  faq_title TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cms_custom_uniform_list_items (
  id SERIAL PRIMARY KEY,
  group_key TEXT NOT NULL,
  item_no TEXT,
  title TEXT,
  description TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
