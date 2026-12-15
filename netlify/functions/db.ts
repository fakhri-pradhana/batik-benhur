import { getDatabase } from '@netlify/database'

export function getDb() {
  const connectionString =
    process.env.NETLIFY_DB_URL ||
    process.env.NETLIFY_DATABASE_URL ||
    process.env.DATABASE_URL

  return connectionString ? getDatabase({ connectionString }) : getDatabase()
}
