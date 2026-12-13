import { ensureTables, getSql } from './db'

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })
}

// Editorial page configuration stays grouped by named section. Catalog and
// customer-facing collections are stored as independent domain rows.
export default async function handler(req: Request): Promise<Response> {
  try {
    await ensureTables()
    const sql = getSql()
    if (req.method === 'GET') {
      const [products, portfolio, testimonials, categories, items, sections] = await Promise.all([
        sql`SELECT data FROM cms_products ORDER BY position`,
        sql`SELECT data FROM cms_portfolio ORDER BY position`,
        sql`SELECT data FROM cms_testimonials ORDER BY position`,
        sql`SELECT id, label FROM cms_faq_categories ORDER BY position`,
        sql`SELECT id, category_id, question, answer FROM cms_faq_items ORDER BY position`,
        sql`SELECT section_key, data FROM cms_content_sections`,
      ])
      if (!products.length && !portfolio.length && !testimonials.length && !categories.length && !sections.length) {
        return jsonResponse({ error: 'Not initialized' }, 404)
      }
      const faqMap = new Map<string, { id: string; label: string; items: { id: string; question: string; answer: string }[] }>()
      for (const row of categories) faqMap.set(row.id, { id: row.id, label: row.label, items: [] })
      for (const row of items) faqMap.get(row.category_id)?.items.push({ id: row.id, question: row.question, answer: row.answer })
      const result: Record<string, unknown> = {
        schemaVersion: 2,
        products: products.map((row) => row.data),
        portfolio: portfolio.map((row) => row.data),
        testimonials: testimonials.map((row) => row.data),
        faqs: [...faqMap.values()],
      }
      for (const row of sections) result[row.section_key] = row.data
      return jsonResponse(result)
    }
    if (req.method === 'POST') {
      const payload = await req.json() as Record<string, any>
      // Replace domain collections in order. Rows retain stable IDs; FAQ items
      // have real foreign keys and are removed automatically with their category.
      await sql`DELETE FROM cms_products`
      for (const [position, item] of (payload.products ?? []).entries()) await sql`INSERT INTO cms_products(id, data, position) VALUES (${item.id}, ${JSON.stringify(item)}::jsonb, ${position})`
      await sql`DELETE FROM cms_portfolio`
      for (const [position, item] of (payload.portfolio ?? []).entries()) await sql`INSERT INTO cms_portfolio(id, data, position) VALUES (${item.id}, ${JSON.stringify(item)}::jsonb, ${position})`
      await sql`DELETE FROM cms_testimonials`
      for (const [position, item] of (payload.testimonials ?? []).entries()) await sql`INSERT INTO cms_testimonials(id, data, position) VALUES (${item.id}, ${JSON.stringify(item)}::jsonb, ${position})`
      await sql`DELETE FROM cms_faq_categories`
      for (const [position, category] of (payload.faqs ?? []).entries()) {
        await sql`INSERT INTO cms_faq_categories(id, label, position) VALUES (${category.id}, ${category.label}, ${position})`
        for (const [itemPosition, item] of (category.items ?? []).entries()) await sql`INSERT INTO cms_faq_items(id, category_id, question, answer, position) VALUES (${item.id}, ${category.id}, ${item.question}, ${item.answer}, ${itemPosition})`
      }
      for (const section of ['site', 'homePage', 'customUniformPage', 'masterData']) {
        if (payload[section] !== undefined) await sql`INSERT INTO cms_content_sections(section_key, data, updated_at) VALUES (${section}, ${JSON.stringify(payload[section])}::jsonb, NOW()) ON CONFLICT(section_key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`
      }
      return jsonResponse({ ok: true })
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM cms_products`
      await sql`DELETE FROM cms_portfolio`
      await sql`DELETE FROM cms_testimonials`
      await sql`DELETE FROM cms_faq_categories`
      await sql`DELETE FROM cms_content_sections`
      return jsonResponse({ ok: true })
    }
    return jsonResponse({ error: 'Method not allowed' }, 405)
  } catch (err) {
    console.error('[api/cms] error:', err)
    return jsonResponse({ error: err instanceof Error ? err.message : 'Internal server error' }, 500)
  }
}
