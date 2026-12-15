import { purgeCache } from '@netlify/cache'
import { getDb } from './db'
import { cmsAuthorization, isSameOrigin } from './auth'

function jsonResponse(data: unknown, status = 200, headers: HeadersInit = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}

async function purgeCmsCache(): Promise<void> {
  try {
    await purgeCache({ tags: ['cms-content'] })
  } catch (error) {
    // Cache expiry is short, so a purge outage must not turn a successful save
    // into a failed CMS write.
    console.error('[api/cms] failed to purge public CMS cache:', error)
  }
}

export default async function handler(req: Request): Promise<Response> {
  try {
    const { sql, pool } = getDb()

    if (req.method === 'GET') {
      const [
        productRows,
        productImages,
        productSizes,
        productVariants,
        portfolioRows,
        portfolioColors,
        portfolioTags,
        testimonialRows,
        faqCatRows,
        faqItemRows,
        categoryRows,
        badgeRows,
        sizePresetRows,
        clientTypeRows,
        colorRows,
        deadlineRows,
        siteRows,
        homeRows,
        homeListRows,
        cuRows,
        cuListRows,
        logoRows,
      ] = await Promise.all([
        sql`SELECT * FROM cms_products ORDER BY position`,
        sql`SELECT product_id, url FROM cms_product_images ORDER BY position`,
        sql`SELECT product_id, size_label FROM cms_product_sizes ORDER BY position`,
        sql`SELECT product_id, variant_name FROM cms_product_variants ORDER BY position`,
        sql`SELECT * FROM cms_portfolio ORDER BY position`,
        sql`SELECT portfolio_id, hex FROM cms_portfolio_colors ORDER BY position`,
        sql`SELECT portfolio_id, tag FROM cms_portfolio_tags ORDER BY position`,
        sql`SELECT * FROM cms_testimonials ORDER BY position`,
        sql`SELECT id, label FROM cms_faq_categories ORDER BY position`,
        sql`SELECT id, category_id, question, answer FROM cms_faq_items ORDER BY position`,
        sql`SELECT * FROM cms_categories ORDER BY position`,
        sql`SELECT * FROM cms_badges ORDER BY position`,
        sql`SELECT name FROM cms_size_presets ORDER BY position`,
        sql`SELECT name FROM cms_client_types ORDER BY position`,
        sql`SELECT * FROM cms_uniform_colors ORDER BY position`,
        sql`SELECT * FROM cms_uniform_deadlines ORDER BY position`,
        sql`SELECT * FROM cms_site_settings WHERE id = 'default' LIMIT 1`,
        sql`SELECT * FROM cms_homepage_sections WHERE id = 'default' LIMIT 1`,
        sql`SELECT * FROM cms_homepage_list_items ORDER BY position`,
        sql`SELECT * FROM cms_custom_uniform_sections WHERE id = 'default' LIMIT 1`,
        sql`SELECT * FROM cms_custom_uniform_list_items ORDER BY position`,
        sql`SELECT id, name, alt_text, logo_url, is_active FROM cms_institution_logos ORDER BY position`,
      ])

      if (
        !productRows.length &&
        !portfolioRows.length &&
        !testimonialRows.length &&
        !faqCatRows.length &&
        !categoryRows.length &&
        !siteRows.length
      ) {
        return jsonResponse({ error: 'Not initialized' }, 404)
      }

      // Rebuild products
      const imgMap = new Map<string, string[]>()
      for (const r of productImages) {
        const pid = r.product_id as string
        if (!imgMap.has(pid)) imgMap.set(pid, [])
        imgMap.get(pid)!.push(r.url as string)
      }
      const sizeMap = new Map<string, string[]>()
      for (const r of productSizes) {
        const pid = r.product_id as string
        if (!sizeMap.has(pid)) sizeMap.set(pid, [])
        sizeMap.get(pid)!.push(r.size_label as string)
      }
      const varMap = new Map<string, string[]>()
      for (const r of productVariants) {
        const pid = r.product_id as string
        if (!varMap.has(pid)) varMap.set(pid, [])
        varMap.get(pid)!.push(r.variant_name as string)
      }

      const products = productRows.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category_id,
        price: Number(p.price),
        images: imgMap.get(p.id as string) ?? [],
        description: p.description,
        sizes: sizeMap.get(p.id as string),
        variants: varMap.get(p.id as string),
        shopeeUrl: p.shopee_url || undefined,
        featured: Boolean(p.featured),
        badge: p.badge_id || undefined,
        createdAt: p.created_at,
      }))

      // Rebuild portfolio
      const pColorMap = new Map<string, string[]>()
      for (const r of portfolioColors) {
        const pid = r.portfolio_id as string
        if (!pColorMap.has(pid)) pColorMap.set(pid, [])
        pColorMap.get(pid)!.push(r.hex as string)
      }
      const pTagMap = new Map<string, string[]>()
      for (const r of portfolioTags) {
        const pid = r.portfolio_id as string
        if (!pTagMap.has(pid)) pTagMap.set(pid, [])
        pTagMap.get(pid)!.push(r.tag as string)
      }

      const portfolio = portfolioRows.map((p) => ({
        id: p.id,
        clientName: p.client_name,
        clientType: p.client_type,
        quantity: Number(p.quantity),
        motif: p.motif,
        colors: pColorMap.get(p.id as string) ?? [],
        material: p.material,
        description: p.description,
        image: p.image,
        tags: pTagMap.get(p.id as string) ?? [],
      }))

      // Rebuild testimonials
      const testimonials = testimonialRows.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        type: t.type,
        rating: Number(t.rating),
        text: t.text,
        avatar: t.avatar,
      }))

      // Rebuild FAQs
      const faqMap = new Map<
        string,
        { id: string; label: string; items: { id: string; question: string; answer: string }[] }
      >()
      for (const c of faqCatRows) {
        faqMap.set(c.id as string, { id: c.id as string, label: c.label as string, items: [] })
      }
      for (const i of faqItemRows) {
        faqMap.get(i.category_id as string)?.items.push({
          id: i.id as string,
          question: i.question as string,
          answer: i.answer as string,
        })
      }

      // Rebuild Master Data
      const masterData =
        categoryRows.length || badgeRows.length
          ? {
              categories: categoryRows.map((c) => ({
                id: c.id,
                label: c.label,
                description: c.description,
                ctaLabel: c.cta_label,
                image: c.image,
              })),
              badges: badgeRows.map((b) => ({
                id: b.id,
                label: b.label,
                tone: b.tone,
              })),
              sizePresets: sizePresetRows.map((s) => s.name),
              clientTypes: clientTypeRows.map((c) => c.name),
              uniformColors: colorRows.map((c) => ({
                id: c.id,
                label: c.label,
                hex: c.hex,
                motifStroke: c.motif_stroke,
                accentColor: c.accent_color,
              })),
              uniformDeadlines: deadlineRows.map((d) => ({
                id: d.id,
                label: d.label,
              })),
            }
          : undefined

      // Rebuild Site Settings
      const s = siteRows[0]
      const site = s
        ? {
            name: s.name,
            tagline: s.tagline,
            description: s.description,
            whatsappNumber: s.whatsapp_number,
            email: s.email,
            instagram: s.instagram,
            shopee: s.shopee,
            address: s.address,
            operationalHours: s.operational_hours,
            whatsappTemplates: {
              generalContact: s.wa_template_general,
              uniformConsultation: s.wa_template_uniform,
            },
          }
        : undefined

      // Rebuild HomePage
      const h = homeRows[0]
      const homePage = h
        ? {
            hero: {
              label: h.hero_label,
              headlinePrefix1: h.hero_headline_prefix_1,
              headlineHighlight1: h.hero_headline_highlight_1,
              headlinePrefix2: h.hero_headline_prefix_2,
              headlineHighlight2: h.hero_headline_highlight_2,
              subtitle: h.hero_subtitle,
              primaryCtaText: h.hero_primary_cta,
              secondaryCtaText: h.hero_secondary_cta,
              trustCues: homeListRows
                .filter((r) => r.group_key === 'hero_trust_cue')
                .map((r) => r.description),
              image: h.hero_image,
            },
            categorySection: {
              label: h.category_label,
              title: h.category_title,
            },
            featuredSection: {
              label: h.featured_label,
              title: h.featured_title,
              subtitle: h.featured_subtitle,
              linkText: h.featured_link_text,
            },
            customUniform: {
              label: h.custom_label,
              title: h.custom_title,
              description: h.custom_description,
              bullets: homeListRows
                .filter((r) => r.group_key === 'custom_bullet')
                .map((r) => r.description),
              ctaText: h.custom_cta_text,
              secondaryCtaText: h.custom_secondary_cta_text,
            },
            processTimeline: {
              label: h.process_label,
              title: h.process_title,
              ctaText: h.process_cta_text,
              steps: homeListRows
                .filter((r) => r.group_key === 'process_step')
                .map((r) => ({
                  no: r.item_no || '',
                  title: r.title || '',
                  desc: r.description,
                })),
            },
            whyBenhur: {
              label: h.why_label,
              title: h.why_title,
              values: homeListRows
                .filter((r) => r.group_key === 'why_value')
                .map((r) => ({
                  title: r.title || '',
                  desc: r.description,
                })),
            },
            portfolioSection: {
              label: h.portfolio_label,
              title: h.portfolio_title,
              note: h.portfolio_note,
              show: Boolean(h.portfolio_show),
            },
            faqSection: {
              label: h.faq_label,
              title: h.faq_title,
            },
            finalCta: {
              label: h.final_cta_label,
              title: h.final_cta_title,
              description: h.final_cta_description,
              primaryCtaText: h.final_cta_primary_text,
              secondaryCtaText: h.final_cta_secondary_text,
            },
          }
        : undefined

      // Rebuild CustomUniformPage
      const cu = cuRows[0]
      const customUniformPage = cu
        ? {
            hero: {
              label: cu.hero_label,
              title: cu.hero_title,
              description: cu.hero_description,
              ctaText: cu.hero_cta_text,
            },
            configurator: {
              title: cu.config_title,
              subtitle: cu.config_subtitle,
              disclaimer: cu.config_disclaimer,
              submitText: cu.config_submit_text,
              resetText: cu.config_reset_text,
            },
            process: {
              label: cu.process_label,
              title: cu.process_title,
              steps: cuListRows
                .filter((r) => r.group_key === 'process_step')
                .map((r) => ({
                  no: r.item_no || '',
                  title: r.title || '',
                  desc: r.description,
                })),
            },
            portfolioSection: {
              label: cu.portfolio_label,
              title: cu.portfolio_title,
              note: cu.portfolio_note,
              show: Boolean(cu.portfolio_show),
            },
            inquiryForm: {
              label: cu.form_label,
              title: cu.form_title,
              subtitle: cu.form_subtitle,
              submitText: cu.form_submit_text,
              successTitle: cu.form_success_title,
              successMessage: cu.form_success_message,
              kebutuhanOptions: cuListRows
                .filter((r) => r.group_key === 'kebutuhan_option')
                .map((r) => r.description),
            },
            faqSection: {
              label: cu.faq_label,
              title: cu.faq_title,
            },
          }
        : undefined

      return jsonResponse({
        schemaVersion: 2,
        products,
        portfolio,
        testimonials,
        faqs: [...faqMap.values()],
        ...(site ? { site } : {}),
        ...(homePage ? { homePage } : {}),
        ...(customUniformPage ? { customUniformPage } : {}),
        ...(masterData ? { masterData } : {}),
        institutionLogos: logoRows.map((logo) => ({
          id: logo.id, name: logo.name, altText: logo.alt_text,
          logoUrl: logo.logo_url, active: Boolean(logo.is_active),
        })),
      }, 200, {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=60, stale-while-revalidate=120',
        'Netlify-Cache-Tag': 'cms-content',
      })
    }

    if (req.method === 'POST') {
      if (!isSameOrigin(req)) return jsonResponse({ error: 'Origin tidak diizinkan.' }, 403)
      const auth = await cmsAuthorization(req, 'cms')
      if (auth.response) return auth.response
      const payload = (await req.json()) as Record<string, any>

      const products = Array.isArray(payload.products) ? payload.products : []
      const slugSet = new Set<string>()
      for (const product of products) {
        const slug = String(product.slug || product.id || '').trim().toLowerCase()
        if (!slug) return jsonResponse({ error: 'Setiap produk harus memiliki slug.' }, 400)
        if (slugSet.has(slug)) return jsonResponse({ error: `Slug produk duplikat: ${slug}` }, 400)
        slugSet.add(slug)
      }

      const client = await pool.connect()
      try {
        await client.query('BEGIN')
        // CMS currently saves a full snapshot. Serialize snapshots so concurrent
        // admins cannot interleave delete/reinsert operations.
        await client.query('SELECT pg_advisory_xact_lock(381672, 1)')
        const txSql = ((strings: TemplateStringsArray, ...params: unknown[]) => {
          const query = sql(strings, ...params).toSQL()
          return client.query(query.sql, query.params as unknown[]).then((result) => result.rows)
        }) as typeof sql
        const sql = txSql

        if (Array.isArray(payload.institutionLogos)) {
          await sql`DELETE FROM cms_institution_logos`
          for (const [position, logo] of payload.institutionLogos.entries()) {
            await sql`INSERT INTO cms_institution_logos (id, name, alt_text, logo_url, position, is_active) VALUES (${logo.id}, ${logo.name}, ${logo.altText || ''}, ${logo.logoUrl}, ${position}, ${Boolean(logo.active)})`
          }
        }

        // 1. Products + child tables
        await sql`DELETE FROM cms_products`
        for (const [pos, p] of (payload.products ?? []).entries()) {
          await sql`
            INSERT INTO cms_products (id, slug, name, category_id, price, description, shopee_url, featured, badge_id, created_at, position)
            VALUES (${p.id}, ${p.slug || p.id}, ${p.name}, ${p.category || 'daster'}, ${Number(p.price || 0)}, ${p.description || ''}, ${p.shopeeUrl || null}, ${Boolean(p.featured)}, ${p.badge || null}, ${p.createdAt || ''}, ${pos})
          `
          for (const [imgPos, url] of (p.images ?? []).entries()) {
            await sql`INSERT INTO cms_product_images (product_id, url, position) VALUES (${p.id}, ${url}, ${imgPos})`
          }
          for (const [szPos, sz] of (p.sizes ?? []).entries()) {
            await sql`INSERT INTO cms_product_sizes (product_id, size_label, position) VALUES (${p.id}, ${sz}, ${szPos})`
          }
          for (const [vPos, v] of (p.variants ?? []).entries()) {
            await sql`INSERT INTO cms_product_variants (product_id, variant_name, position) VALUES (${p.id}, ${v}, ${vPos})`
          }
        }

        // 2. Portfolio + child tables
        await sql`DELETE FROM cms_portfolio`
        for (const [pos, p] of (payload.portfolio ?? []).entries()) {
          await sql`
            INSERT INTO cms_portfolio (id, client_name, client_type, quantity, motif, material, description, image, position)
            VALUES (${p.id}, ${p.clientName}, ${p.clientType}, ${Number(p.quantity || 0)}, ${p.motif || ''}, ${p.material || ''}, ${p.description || ''}, ${p.image || ''}, ${pos})
          `
          for (const [cPos, hex] of (p.colors ?? []).entries()) {
            await sql`INSERT INTO cms_portfolio_colors (portfolio_id, hex, position) VALUES (${p.id}, ${hex}, ${cPos})`
          }
          for (const [tPos, tag] of (p.tags ?? []).entries()) {
            await sql`INSERT INTO cms_portfolio_tags (portfolio_id, tag, position) VALUES (${p.id}, ${tag}, ${tPos})`
          }
        }

        // 3. Testimonials
        await sql`DELETE FROM cms_testimonials`
        for (const [pos, t] of (payload.testimonials ?? []).entries()) {
          await sql`
            INSERT INTO cms_testimonials (id, name, role, type, rating, text, avatar, is_demo, position)
            VALUES (${t.id}, ${t.name}, ${t.role}, ${t.type || 'retail'}, ${Number(t.rating || 5)}, ${t.text}, ${t.avatar || 'BB'}, FALSE, ${pos})
          `
        }

        // 4. FAQs
        await sql`DELETE FROM cms_faq_categories`
        for (const [pos, cat] of (payload.faqs ?? []).entries()) {
          await sql`INSERT INTO cms_faq_categories (id, label, position) VALUES (${cat.id}, ${cat.label}, ${pos})`
          for (const [iPos, item] of (cat.items ?? []).entries()) {
            await sql`INSERT INTO cms_faq_items (id, category_id, question, answer, position) VALUES (${item.id}, ${cat.id}, ${item.question}, ${item.answer}, ${iPos})`
          }
        }

        // 5. Master Data
        if (payload.masterData) {
          const md = payload.masterData
          await sql`DELETE FROM cms_categories`
          for (const [pos, c] of (md.categories ?? []).entries()) {
            await sql`INSERT INTO cms_categories (id, label, description, cta_label, image, position) VALUES (${c.id}, ${c.label}, ${c.description || ''}, ${c.ctaLabel || ''}, ${c.image || ''}, ${pos})`
          }
          await sql`DELETE FROM cms_badges`
          for (const [pos, b] of (md.badges ?? []).entries()) {
            await sql`INSERT INTO cms_badges (id, label, tone, position) VALUES (${b.id}, ${b.label}, ${b.tone || 'gold'}, ${pos})`
          }
          await sql`DELETE FROM cms_size_presets`
          for (const [pos, name] of (md.sizePresets ?? []).entries()) {
            await sql`INSERT INTO cms_size_presets (name, position) VALUES (${name}, ${pos}) ON CONFLICT (name) DO NOTHING`
          }
          await sql`DELETE FROM cms_client_types`
          for (const [pos, name] of (md.clientTypes ?? []).entries()) {
            await sql`INSERT INTO cms_client_types (name, position) VALUES (${name}, ${pos}) ON CONFLICT (name) DO NOTHING`
          }
          await sql`DELETE FROM cms_uniform_colors`
          for (const [pos, col] of (md.uniformColors ?? []).entries()) {
            await sql`INSERT INTO cms_uniform_colors (id, label, hex, motif_stroke, accent_color, position) VALUES (${col.id}, ${col.label}, ${col.hex}, ${col.motifStroke}, ${col.accentColor}, ${pos})`
          }
          await sql`DELETE FROM cms_uniform_deadlines`
          for (const [pos, d] of (md.uniformDeadlines ?? []).entries()) {
            await sql`INSERT INTO cms_uniform_deadlines (id, label, position) VALUES (${d.id}, ${d.label}, ${pos})`
          }
        }

        // 6. Site Settings
        if (payload.site) {
          const s = payload.site
          await sql`
            INSERT INTO cms_site_settings (id, name, tagline, description, whatsapp_number, email, instagram, shopee, address, operational_hours, wa_template_general, wa_template_uniform, updated_at)
            VALUES ('default', ${s.name}, ${s.tagline}, ${s.description}, ${s.whatsappNumber}, ${s.email || ''}, ${s.instagram}, ${s.shopee}, ${s.address}, ${s.operationalHours}, ${s.whatsappTemplates?.generalContact || ''}, ${s.whatsappTemplates?.uniformConsultation || ''}, NOW())
            ON CONFLICT (id) DO UPDATE SET
              name = EXCLUDED.name,
              tagline = EXCLUDED.tagline,
              description = EXCLUDED.description,
              whatsapp_number = EXCLUDED.whatsapp_number,
              email = EXCLUDED.email,
              instagram = EXCLUDED.instagram,
              shopee = EXCLUDED.shopee,
              address = EXCLUDED.address,
              operational_hours = EXCLUDED.operational_hours,
              wa_template_general = EXCLUDED.wa_template_general,
              wa_template_uniform = EXCLUDED.wa_template_uniform,
              updated_at = NOW()
          `
        }

        // 7. HomePage
        if (payload.homePage) {
          const hp = payload.homePage
          await sql`
            INSERT INTO cms_homepage_sections (
              id, hero_label, hero_headline_prefix_1, hero_headline_highlight_1, hero_headline_prefix_2, hero_headline_highlight_2,
              hero_subtitle, hero_primary_cta, hero_secondary_cta, hero_image,
              category_label, category_title,
              featured_label, featured_title, featured_subtitle, featured_link_text,
              custom_label, custom_title, custom_description, custom_cta_text, custom_secondary_cta_text,
              process_label, process_title, process_cta_text,
              why_label, why_title,
              portfolio_label, portfolio_title, portfolio_note, portfolio_show,
              faq_label, faq_title,
              final_cta_label, final_cta_title, final_cta_description, final_cta_primary_text, final_cta_secondary_text,
              updated_at
            ) VALUES (
              'default', ${hp.hero.label}, ${hp.hero.headlinePrefix1}, ${hp.hero.headlineHighlight1}, ${hp.hero.headlinePrefix2}, ${hp.hero.headlineHighlight2},
              ${hp.hero.subtitle}, ${hp.hero.primaryCtaText}, ${hp.hero.secondaryCtaText}, ${hp.hero.image},
              ${hp.categorySection.label}, ${hp.categorySection.title},
              ${hp.featuredSection.label}, ${hp.featuredSection.title}, ${hp.featuredSection.subtitle}, ${hp.featuredSection.linkText},
              ${hp.customUniform.label}, ${hp.customUniform.title}, ${hp.customUniform.description}, ${hp.customUniform.ctaText}, ${hp.customUniform.secondaryCtaText},
              ${hp.processTimeline.label}, ${hp.processTimeline.title}, ${hp.processTimeline.ctaText},
              ${hp.whyBenhur.label}, ${hp.whyBenhur.title},
              ${hp.portfolioSection.label}, ${hp.portfolioSection.title}, ${hp.portfolioSection.note}, ${Boolean(hp.portfolioSection.show)},
              ${hp.faqSection.label}, ${hp.faqSection.title},
              ${hp.finalCta.label}, ${hp.finalCta.title}, ${hp.finalCta.description}, ${hp.finalCta.primaryCtaText}, ${hp.finalCta.secondaryCtaText},
              NOW()
            )
            ON CONFLICT (id) DO UPDATE SET
              hero_label = EXCLUDED.hero_label,
              hero_headline_prefix_1 = EXCLUDED.hero_headline_prefix_1,
              hero_headline_highlight_1 = EXCLUDED.hero_headline_highlight_1,
              hero_headline_prefix_2 = EXCLUDED.hero_headline_prefix_2,
              hero_headline_highlight_2 = EXCLUDED.hero_headline_highlight_2,
              hero_subtitle = EXCLUDED.hero_subtitle,
              hero_primary_cta = EXCLUDED.hero_primary_cta,
              hero_secondary_cta = EXCLUDED.hero_secondary_cta,
              hero_image = EXCLUDED.hero_image,
              category_label = EXCLUDED.category_label,
              category_title = EXCLUDED.category_title,
              featured_label = EXCLUDED.featured_label,
              featured_title = EXCLUDED.featured_title,
              featured_subtitle = EXCLUDED.featured_subtitle,
              featured_link_text = EXCLUDED.featured_link_text,
              custom_label = EXCLUDED.custom_label,
              custom_title = EXCLUDED.custom_title,
              custom_description = EXCLUDED.custom_description,
              custom_cta_text = EXCLUDED.custom_cta_text,
              custom_secondary_cta_text = EXCLUDED.custom_secondary_cta_text,
              process_label = EXCLUDED.process_label,
              process_title = EXCLUDED.process_title,
              process_cta_text = EXCLUDED.process_cta_text,
              why_label = EXCLUDED.why_label,
              why_title = EXCLUDED.why_title,
              portfolio_label = EXCLUDED.portfolio_label,
              portfolio_title = EXCLUDED.portfolio_title,
              portfolio_note = EXCLUDED.portfolio_note,
              portfolio_show = EXCLUDED.portfolio_show,
              faq_label = EXCLUDED.faq_label,
              faq_title = EXCLUDED.faq_title,
              final_cta_label = EXCLUDED.final_cta_label,
              final_cta_title = EXCLUDED.final_cta_title,
              final_cta_description = EXCLUDED.final_cta_description,
              final_cta_primary_text = EXCLUDED.final_cta_primary_text,
              final_cta_secondary_text = EXCLUDED.final_cta_secondary_text,
              updated_at = NOW()
          `

          await sql`DELETE FROM cms_homepage_list_items`
          for (const [pos, cue] of (hp.hero.trustCues ?? []).entries()) {
            await sql`INSERT INTO cms_homepage_list_items (group_key, description, position) VALUES ('hero_trust_cue', ${cue}, ${pos})`
          }
          for (const [pos, b] of (hp.customUniform.bullets ?? []).entries()) {
            await sql`INSERT INTO cms_homepage_list_items (group_key, description, position) VALUES ('custom_bullet', ${b}, ${pos})`
          }
          for (const [pos, st] of (hp.processTimeline.steps ?? []).entries()) {
            await sql`INSERT INTO cms_homepage_list_items (group_key, item_no, title, description, position) VALUES ('process_step', ${st.no}, ${st.title}, ${st.desc}, ${pos})`
          }
          for (const [pos, v] of (hp.whyBenhur.values ?? []).entries()) {
            await sql`INSERT INTO cms_homepage_list_items (group_key, title, description, position) VALUES ('why_value', ${v.title}, ${v.desc}, ${pos})`
          }
        }

        // 8. CustomUniformPage
        if (payload.customUniformPage) {
          const cu = payload.customUniformPage
          await sql`
            INSERT INTO cms_custom_uniform_sections (
              id, hero_label, hero_title, hero_description, hero_cta_text,
              config_title, config_subtitle, config_disclaimer, config_submit_text, config_reset_text,
              process_label, process_title,
              portfolio_label, portfolio_title, portfolio_note, portfolio_show,
              form_label, form_title, form_subtitle, form_submit_text, form_success_title, form_success_message,
              faq_label, faq_title, updated_at
            ) VALUES (
              'default', ${cu.hero.label}, ${cu.hero.title}, ${cu.hero.description}, ${cu.hero.ctaText},
              ${cu.configurator.title}, ${cu.configurator.subtitle}, ${cu.configurator.disclaimer}, ${cu.configurator.submitText}, ${cu.configurator.resetText},
              ${cu.process.label}, ${cu.process.title},
              ${cu.portfolioSection.label}, ${cu.portfolioSection.title}, ${cu.portfolioSection.note}, ${Boolean(cu.portfolioSection.show)},
              ${cu.inquiryForm.label}, ${cu.inquiryForm.title}, ${cu.inquiryForm.subtitle}, ${cu.inquiryForm.submitText}, ${cu.inquiryForm.successTitle}, ${cu.inquiryForm.successMessage},
              ${cu.faqSection.label}, ${cu.faqSection.title}, NOW()
            )
            ON CONFLICT (id) DO UPDATE SET
              hero_label = EXCLUDED.hero_label,
              hero_title = EXCLUDED.hero_title,
              hero_description = EXCLUDED.hero_description,
              hero_cta_text = EXCLUDED.hero_cta_text,
              config_title = EXCLUDED.config_title,
              config_subtitle = EXCLUDED.config_subtitle,
              config_disclaimer = EXCLUDED.config_disclaimer,
              config_submit_text = EXCLUDED.config_submit_text,
              config_reset_text = EXCLUDED.config_reset_text,
              process_label = EXCLUDED.process_label,
              process_title = EXCLUDED.process_title,
              portfolio_label = EXCLUDED.portfolio_label,
              portfolio_title = EXCLUDED.portfolio_title,
              portfolio_note = EXCLUDED.portfolio_note,
              portfolio_show = EXCLUDED.portfolio_show,
              form_label = EXCLUDED.form_label,
              form_title = EXCLUDED.form_title,
              form_subtitle = EXCLUDED.form_subtitle,
              form_submit_text = EXCLUDED.form_submit_text,
              form_success_title = EXCLUDED.form_success_title,
              form_success_message = EXCLUDED.form_success_message,
              faq_label = EXCLUDED.faq_label,
              faq_title = EXCLUDED.faq_title,
              updated_at = NOW()
          `

          await sql`DELETE FROM cms_custom_uniform_list_items`
          for (const [pos, st] of (cu.process.steps ?? []).entries()) {
            await sql`INSERT INTO cms_custom_uniform_list_items (group_key, item_no, title, description, position) VALUES ('process_step', ${st.no}, ${st.title}, ${st.desc}, ${pos})`
          }
          for (const [pos, opt] of (cu.inquiryForm.kebutuhanOptions ?? []).entries()) {
            await sql`INSERT INTO cms_custom_uniform_list_items (group_key, description, position) VALUES ('kebutuhan_option', ${opt}, ${pos})`
          }
        }

        await client.query('COMMIT')
      } catch (error) {
        await client.query('ROLLBACK').catch(() => undefined)
        throw error
      } finally {
        client.release()
      }
      await purgeCmsCache()
      return jsonResponse({ ok: true })
    }

    if (req.method === 'DELETE') {
      if (!isSameOrigin(req)) return jsonResponse({ error: 'Origin tidak diizinkan.' }, 403)
      const auth = await cmsAuthorization(req, 'super')
      if (auth.response) return auth.response
      const client = await pool.connect()
      try {
        await client.query('BEGIN')
        await client.query('SELECT pg_advisory_xact_lock(381672, 1)')
        await client.query('DELETE FROM cms_institution_logos')
        await client.query('DELETE FROM cms_products')
        await client.query('DELETE FROM cms_portfolio')
        await client.query('DELETE FROM cms_testimonials')
        await client.query('DELETE FROM cms_faq_categories')
        await client.query('DELETE FROM cms_categories')
        await client.query('DELETE FROM cms_badges')
        await client.query('DELETE FROM cms_size_presets')
        await client.query('DELETE FROM cms_client_types')
        await client.query('DELETE FROM cms_uniform_colors')
        await client.query('DELETE FROM cms_uniform_deadlines')
        await client.query('DELETE FROM cms_site_settings')
        await client.query('DELETE FROM cms_homepage_sections')
        await client.query('DELETE FROM cms_homepage_list_items')
        await client.query('DELETE FROM cms_custom_uniform_sections')
        await client.query('DELETE FROM cms_custom_uniform_list_items')
        await client.query('COMMIT')
      } catch (error) {
        await client.query('ROLLBACK').catch(() => undefined)
        throw error
      } finally {
        client.release()
      }
      await purgeCmsCache()
      return jsonResponse({ ok: true })
    }

    return jsonResponse({ error: 'Method not allowed' }, 405)
  } catch (err) {
    console.error('[api/cms] error:', err)
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      500
    )
  }
}
