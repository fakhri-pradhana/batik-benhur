-- Add numeric, auto-incrementing surrogate primary keys to CMS entities.
-- Existing text IDs remain unique business keys so current URLs and API
-- contracts stay stable. Child rows that already use SERIAL IDs remain as-is.
DO $$
DECLARE
  table_name TEXT;
  key_column TEXT;
  primary_name TEXT;
  foreign_key RECORD;
BEGIN
  -- Existing relations point at the text business keys; temporarily remove
  -- them so the primary constraints can move to row_id.
  FOR foreign_key IN
    SELECT conrelid::regclass AS child_table, conname
    FROM pg_constraint
    WHERE contype = 'f'
      AND confrelid IN (
        to_regclass('public.cms_products'), to_regclass('public.cms_portfolio'),
        to_regclass('public.cms_faq_categories')
      )
  LOOP
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT %I', foreign_key.child_table, foreign_key.conname);
  END LOOP;

  FOREACH table_name IN ARRAY ARRAY[
    'cms_images', 'cms_categories', 'cms_badges', 'cms_size_presets',
    'cms_client_types', 'cms_uniform_colors', 'cms_uniform_deadlines',
    'cms_products', 'cms_portfolio', 'cms_testimonials',
    'cms_faq_categories', 'cms_faq_items', 'cms_site_settings',
    'cms_homepage_sections', 'cms_custom_uniform_sections'
  ] LOOP
    IF to_regclass(format('public.%I', table_name)) IS NOT NULL THEN
      key_column := CASE WHEN table_name IN ('cms_size_presets', 'cms_client_types') THEN 'name' ELSE 'id' END;
      EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS row_id BIGSERIAL', table_name);
      SELECT conname INTO primary_name
      FROM pg_constraint
      WHERE conrelid = to_regclass(format('public.%I', table_name)) AND contype = 'p';
      IF primary_name IS NOT NULL THEN
        EXECUTE format('ALTER TABLE public.%I DROP CONSTRAINT %I', table_name, primary_name);
        primary_name := NULL;
      END IF;
      EXECUTE format('ALTER TABLE public.%I ADD CONSTRAINT %I PRIMARY KEY (row_id)', table_name, table_name || '_pkey');
      EXECUTE format('CREATE UNIQUE INDEX IF NOT EXISTS %I ON public.%I (%I)', table_name || '_' || key_column || '_uniq', table_name, key_column);
    END IF;
  END LOOP;

  IF to_regclass('public.cms_faq_items') IS NOT NULL AND to_regclass('public.cms_faq_categories') IS NOT NULL THEN
    ALTER TABLE cms_faq_items ADD CONSTRAINT cms_faq_items_category_id_fkey
      FOREIGN KEY (category_id) REFERENCES cms_faq_categories(id) ON DELETE CASCADE;
  END IF;
  IF to_regclass('public.cms_product_images') IS NOT NULL AND to_regclass('public.cms_products') IS NOT NULL THEN
    ALTER TABLE cms_product_images ADD CONSTRAINT cms_product_images_product_id_fkey
      FOREIGN KEY (product_id) REFERENCES cms_products(id) ON DELETE CASCADE;
    ALTER TABLE cms_product_sizes ADD CONSTRAINT cms_product_sizes_product_id_fkey
      FOREIGN KEY (product_id) REFERENCES cms_products(id) ON DELETE CASCADE;
    ALTER TABLE cms_product_variants ADD CONSTRAINT cms_product_variants_product_id_fkey
      FOREIGN KEY (product_id) REFERENCES cms_products(id) ON DELETE CASCADE;
  END IF;
  IF to_regclass('public.cms_portfolio_colors') IS NOT NULL AND to_regclass('public.cms_portfolio') IS NOT NULL THEN
    ALTER TABLE cms_portfolio_colors ADD CONSTRAINT cms_portfolio_colors_portfolio_id_fkey
      FOREIGN KEY (portfolio_id) REFERENCES cms_portfolio(id) ON DELETE CASCADE;
    ALTER TABLE cms_portfolio_tags ADD CONSTRAINT cms_portfolio_tags_portfolio_id_fkey
      FOREIGN KEY (portfolio_id) REFERENCES cms_portfolio(id) ON DELETE CASCADE;
  END IF;
END $$;
