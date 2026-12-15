import {
  boolean,
  bigserial,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

// Netlify Database stores a numeric surrogate PK (`row_id`) on CMS entities.
// The text `id` columns are stable public/business keys used by existing routes.
export const cmsImages = pgTable('cms_images', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(),
  filename: text('filename').notNull(), mimeType: text('mime_type').notNull(),
  dataBase64: text('data_base64'), blobKey: text('blob_key'), sizeBytes: integer('size_bytes').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const cmsInstitutionLogos = pgTable('cms_institution_logos', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(),
  name: text('name').notNull(), altText: text('alt_text').notNull().default(''), logoUrl: text('logo_url').notNull(),
  position: integer('position').notNull().default(0), active: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const cmsProducts = pgTable('cms_products', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), slug: text('slug').notNull(),
  name: text('name').notNull(), categoryId: text('category_id').notNull(), price: integer('price').notNull().default(0),
  description: text('description').notNull().default(''), shopeeUrl: text('shopee_url'),
  featured: boolean('featured').notNull().default(false), badgeId: text('badge_id'),
  createdAt: text('created_at').notNull().default(''), position: integer('position').notNull().default(0),
})
export const cmsProductImages = pgTable('cms_product_images', {
  id: serial('id').primaryKey(), productId: text('product_id').notNull().references(() => cmsProducts.id, { onDelete: 'cascade' }), url: text('url').notNull(), position: integer('position').notNull().default(0),
})
export const cmsProductSizes = pgTable('cms_product_sizes', {
  id: serial('id').primaryKey(), productId: text('product_id').notNull().references(() => cmsProducts.id, { onDelete: 'cascade' }), sizeLabel: text('size_label').notNull(), position: integer('position').notNull().default(0),
})
export const cmsProductVariants = pgTable('cms_product_variants', {
  id: serial('id').primaryKey(), productId: text('product_id').notNull().references(() => cmsProducts.id, { onDelete: 'cascade' }), variantName: text('variant_name').notNull(), position: integer('position').notNull().default(0),
})

export const cmsPortfolio = pgTable('cms_portfolio', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), clientName: text('client_name').notNull(),
  clientType: text('client_type').notNull(), quantity: integer('quantity').notNull().default(0), motif: text('motif').notNull().default(''),
  material: text('material').notNull().default(''), description: text('description').notNull().default(''),
  image: text('image').notNull().default(''), position: integer('position').notNull().default(0),
})
export const cmsPortfolioColors = pgTable('cms_portfolio_colors', {
  id: serial('id').primaryKey(), portfolioId: text('portfolio_id').notNull().references(() => cmsPortfolio.id, { onDelete: 'cascade' }), hex: text('hex').notNull(), position: integer('position').notNull().default(0),
})
export const cmsPortfolioTags = pgTable('cms_portfolio_tags', {
  id: serial('id').primaryKey(), portfolioId: text('portfolio_id').notNull().references(() => cmsPortfolio.id, { onDelete: 'cascade' }), tag: text('tag').notNull(), position: integer('position').notNull().default(0),
})
export const cmsTestimonials = pgTable('cms_testimonials', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), name: text('name').notNull(), role: text('role').notNull(),
  type: text('type').notNull(), rating: integer('rating').notNull().default(5), text: text('text').notNull(),
  avatar: text('avatar').notNull(), isDemo: boolean('is_demo').notNull().default(false), position: integer('position').notNull().default(0),
})

export const cmsFaqCategories = pgTable('cms_faq_categories', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), label: text('label').notNull(), position: integer('position').notNull().default(0),
})
export const cmsFaqItems = pgTable('cms_faq_items', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), categoryId: text('category_id').notNull().references(() => cmsFaqCategories.id, { onDelete: 'cascade' }),
  question: text('question').notNull(), answer: text('answer').notNull(), position: integer('position').notNull().default(0),
})

export const cmsCategories = pgTable('cms_categories', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), label: text('label').notNull(),
  description: text('description').notNull().default(''), ctaLabel: text('cta_label').notNull().default(''),
  image: text('image').notNull().default(''), position: integer('position').notNull().default(0),
})
export const cmsBadges = pgTable('cms_badges', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), label: text('label').notNull(), tone: text('tone').notNull().default('gold'), position: integer('position').notNull().default(0),
})
export const cmsSizePresets = pgTable('cms_size_presets', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), name: text('name').notNull().unique(), position: integer('position').notNull().default(0),
})
export const cmsClientTypes = pgTable('cms_client_types', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), name: text('name').notNull().unique(), position: integer('position').notNull().default(0),
})
export const cmsUniformColors = pgTable('cms_uniform_colors', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), label: text('label').notNull(), hex: text('hex').notNull(),
  motifStroke: text('motif_stroke').notNull(), accentColor: text('accent_color').notNull(), position: integer('position').notNull().default(0),
})
export const cmsUniformDeadlines = pgTable('cms_uniform_deadlines', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), label: text('label').notNull(), position: integer('position').notNull().default(0),
})

export const cmsSiteSettings = pgTable('cms_site_settings', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), name: text('name').notNull(), tagline: text('tagline').notNull(),
  description: text('description').notNull(), whatsappNumber: text('whatsapp_number').notNull(), email: text('email').notNull(),
  instagram: text('instagram').notNull(), shopee: text('shopee').notNull(), address: text('address').notNull(),
  operationalHours: text('operational_hours').notNull(), waTemplateGeneral: text('wa_template_general').notNull(),
  waTemplateUniform: text('wa_template_uniform').notNull(), updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export const cmsHomepageSections = pgTable('cms_homepage_sections', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(),
  heroLabel: text('hero_label').notNull(), heroHeadlinePrefix1: text('hero_headline_prefix_1').notNull(),
  heroHeadlineHighlight1: text('hero_headline_highlight_1').notNull(), heroHeadlinePrefix2: text('hero_headline_prefix_2').notNull(),
  heroHeadlineHighlight2: text('hero_headline_highlight_2').notNull(), heroSubtitle: text('hero_subtitle').notNull(),
  heroPrimaryCta: text('hero_primary_cta').notNull(), heroSecondaryCta: text('hero_secondary_cta').notNull(), heroImage: text('hero_image').notNull(),
  categoryLabel: text('category_label').notNull(), categoryTitle: text('category_title').notNull(),
  featuredLabel: text('featured_label').notNull(), featuredTitle: text('featured_title').notNull(),
  featuredSubtitle: text('featured_subtitle').notNull(), featuredLinkText: text('featured_link_text').notNull(),
  customLabel: text('custom_label').notNull(), customTitle: text('custom_title').notNull(), customDescription: text('custom_description').notNull(),
  customCtaText: text('custom_cta_text').notNull(), customSecondaryCtaText: text('custom_secondary_cta_text').notNull(),
  processLabel: text('process_label').notNull(), processTitle: text('process_title').notNull(), processCtaText: text('process_cta_text').notNull(),
  whyLabel: text('why_label').notNull(), whyTitle: text('why_title').notNull(), portfolioLabel: text('portfolio_label').notNull(),
  portfolioTitle: text('portfolio_title').notNull(), portfolioNote: text('portfolio_note').notNull(), portfolioShow: boolean('portfolio_show').notNull().default(true),
  faqLabel: text('faq_label').notNull(), faqTitle: text('faq_title').notNull(), finalCtaLabel: text('final_cta_label').notNull(),
  finalCtaTitle: text('final_cta_title').notNull(), finalCtaDescription: text('final_cta_description').notNull(),
  finalCtaPrimaryText: text('final_cta_primary_text').notNull(), finalCtaSecondaryText: text('final_cta_secondary_text').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})
export const cmsCustomUniformSections = pgTable('cms_custom_uniform_sections', {
  rowId: bigserial('row_id', { mode: 'number' }).primaryKey(), id: text('id').notNull().unique(), heroLabel: text('hero_label').notNull(),
  heroTitle: text('hero_title').notNull(), heroDescription: text('hero_description').notNull(), heroCtaText: text('hero_cta_text').notNull(),
  configTitle: text('config_title').notNull(), configSubtitle: text('config_subtitle').notNull(), configDisclaimer: text('config_disclaimer').notNull(),
  configSubmitText: text('config_submit_text').notNull(), configResetText: text('config_reset_text').notNull(),
  processLabel: text('process_label').notNull(), processTitle: text('process_title').notNull(), portfolioLabel: text('portfolio_label').notNull(),
  portfolioTitle: text('portfolio_title').notNull(), portfolioNote: text('portfolio_note').notNull(), portfolioShow: boolean('portfolio_show').notNull().default(true),
  formLabel: text('form_label').notNull(), formTitle: text('form_title').notNull(), formSubtitle: text('form_subtitle').notNull(),
  formSubmitText: text('form_submit_text').notNull(), formSuccessTitle: text('form_success_title').notNull(), formSuccessMessage: text('form_success_message').notNull(),
  faqLabel: text('faq_label').notNull(), faqTitle: text('faq_title').notNull(), updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

// Repeating page content lives in ordered item tables.
export const cmsHomepageListItems = pgTable('cms_homepage_list_items', {
  id: serial('id').primaryKey(), groupKey: text('group_key').notNull(), itemNo: text('item_no'),
  title: text('title'), description: text('description').notNull(), position: integer('position').notNull().default(0),
})
export const cmsCustomUniformListItems = pgTable('cms_custom_uniform_list_items', {
  id: serial('id').primaryKey(), groupKey: text('group_key').notNull(), itemNo: text('item_no'),
  title: text('title'), description: text('description').notNull(), position: integer('position').notNull().default(0),
})
