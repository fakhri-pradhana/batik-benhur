-- Netlify Database owns the active schema through versioned migrations.
-- This file intentionally contains inspection queries only: running ad-hoc
-- CREATE/ALTER statements would drift from the applied migration history.
-- For local development:
--   npx netlify database migrations apply
--   npx netlify database connect --query "SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema='public' AND table_name LIKE 'cms_%' ORDER BY table_name, ordinal_position"

SELECT
  tc.table_name,
  kcu.column_name AS primary_key
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
  AND tc.table_schema = kcu.table_schema
WHERE tc.constraint_type = 'PRIMARY KEY'
  AND tc.table_schema = 'public'
  AND tc.table_name LIKE 'cms_%'
ORDER BY tc.table_name;
