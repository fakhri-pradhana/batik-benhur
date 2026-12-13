import { neon } from '@neondatabase/serverless'

let initialized = false

export function getSql() {
  const connectionString =
    process.env.NETLIFY_DB_URL ||
    process.env.NETLIFY_DATABASE_URL ||
    process.env.DATABASE_URL ||
    process.env.NEON_DATABASE_URL

  if (!connectionString) {
    throw new Error(
      'Database connection string not found (NETLIFY_DB_URL / NETLIFY_DATABASE_URL / DATABASE_URL).'
    )
  }

  return neon(connectionString)
}

export async function ensureTables() {
  if (initialized) return
  const sql = getSql()
  await sql`
    CREATE TABLE IF NOT EXISTS cms_images (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      data_base64 TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
  // The CMS is split by domain. The SQL migration in database/schema.sql is
  // the canonical schema; these statements keep fresh Netlify databases ready.
  await sql`CREATE TABLE IF NOT EXISTS cms_products (id TEXT PRIMARY KEY, data JSONB NOT NULL, position INTEGER NOT NULL DEFAULT 0)`
  await sql`CREATE TABLE IF NOT EXISTS cms_portfolio (id TEXT PRIMARY KEY, data JSONB NOT NULL, position INTEGER NOT NULL DEFAULT 0)`
  await sql`CREATE TABLE IF NOT EXISTS cms_testimonials (id TEXT PRIMARY KEY, data JSONB NOT NULL, position INTEGER NOT NULL DEFAULT 0)`
  await sql`CREATE TABLE IF NOT EXISTS cms_faq_categories (id TEXT PRIMARY KEY, label TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0)`
  await sql`CREATE TABLE IF NOT EXISTS cms_faq_items (id TEXT PRIMARY KEY, category_id TEXT NOT NULL REFERENCES cms_faq_categories(id) ON DELETE CASCADE, question TEXT NOT NULL, answer TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0)`
  await sql`CREATE TABLE IF NOT EXISTS cms_content_sections (section_key TEXT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`
  initialized = true
}
