-- Move image payloads to Netlify Blobs while preserving old database-backed images.
ALTER TABLE cms_images ADD COLUMN IF NOT EXISTS blob_key TEXT;
ALTER TABLE cms_images ALTER COLUMN data_base64 DROP NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS cms_images_blob_key_uniq
  ON cms_images(blob_key) WHERE blob_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS cms_images_created_at_idx ON cms_images(created_at DESC);

-- These indexes support the CMS child-table joins, scoped updates, and ordered reads.
CREATE INDEX IF NOT EXISTS cms_product_images_product_position_idx
  ON cms_product_images(product_id, position);
CREATE INDEX IF NOT EXISTS cms_product_sizes_product_position_idx
  ON cms_product_sizes(product_id, position);
CREATE INDEX IF NOT EXISTS cms_product_variants_product_position_idx
  ON cms_product_variants(product_id, position);
CREATE INDEX IF NOT EXISTS cms_portfolio_colors_portfolio_position_idx
  ON cms_portfolio_colors(portfolio_id, position);
CREATE INDEX IF NOT EXISTS cms_portfolio_tags_portfolio_position_idx
  ON cms_portfolio_tags(portfolio_id, position);
CREATE INDEX IF NOT EXISTS cms_faq_items_category_position_idx
  ON cms_faq_items(category_id, position);
CREATE INDEX IF NOT EXISTS cms_homepage_list_items_group_position_idx
  ON cms_homepage_list_items(group_key, position);
CREATE INDEX IF NOT EXISTS cms_custom_uniform_list_items_group_position_idx
  ON cms_custom_uniform_list_items(group_key, position);
CREATE INDEX IF NOT EXISTS cms_products_category_position_idx
  ON cms_products(category_id, position);
CREATE INDEX IF NOT EXISTS cms_products_badge_idx ON cms_products(badge_id);
CREATE INDEX IF NOT EXISTS cms_products_slug_idx ON cms_products(slug);

-- These deferred constraints allow the existing full-CMS save transaction to
-- replace parent and lookup rows before the transaction is checked at commit.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'cms_products_category_id_fkey') THEN
    ALTER TABLE cms_products ADD CONSTRAINT cms_products_category_id_fkey
      FOREIGN KEY (category_id) REFERENCES cms_categories(id)
      DEFERRABLE INITIALLY DEFERRED NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'cms_products_badge_id_fkey') THEN
    ALTER TABLE cms_products ADD CONSTRAINT cms_products_badge_id_fkey
      FOREIGN KEY (badge_id) REFERENCES cms_badges(id)
      DEFERRABLE INITIALLY DEFERRED NOT VALID;
  END IF;
END $$;

-- This is the unused starter table from the initial Netlify database scaffold.
DROP TABLE IF EXISTS planets;
