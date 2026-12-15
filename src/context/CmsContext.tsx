import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import { products as defaultProducts, type Product } from '@/data/products'
import { portfolioProjects as defaultPortfolio, type PortfolioProject } from '@/data/portfolio'
import { testimonials as defaultTestimonials, type Testimonial } from '@/data/testimonials'
import { faqData as defaultFaqs, type FaqCategory } from '@/data/faq'
import { siteConfig as defaultSiteConfig } from '@/config/site'
import { defaultHomePageContent, type HomePageContent } from '@/data/homepage'
import {
  defaultCustomUniformPageContent,
  type CustomUniformPageContent,
} from '@/data/customUniform'
import { defaultMasterData, type MasterData } from '@/data/masterData'
import type { ToastKind } from '@/components/Toast'

export interface EditableSiteConfig {
  name: string
  tagline: string
  description: string
  whatsappNumber: string
  email: string
  instagram: string
  shopee: string
  address: string
  operationalHours: string
  whatsappTemplates: {
    generalContact: string
    uniformConsultation: string
  }
}

export interface CmsData {
  schemaVersion: number
  products: Product[]
  portfolio: PortfolioProject[]
  testimonials: Testimonial[]
  faqs: FaqCategory[]
  site: EditableSiteConfig
  homePage: HomePageContent
  customUniformPage: CustomUniformPageContent
  masterData: MasterData
  institutionLogos: InstitutionLogo[]
  updatedAt: string
}

export interface InstitutionLogo {
  id: string
  name: string
  altText: string
  logoUrl: string
  active: boolean
}

const SCHEMA_VERSION = 2

function createDefaultData(): CmsData {
  return {
    schemaVersion: SCHEMA_VERSION,
    products: defaultProducts,
    portfolio: defaultPortfolio,
    testimonials: defaultTestimonials,
    faqs: defaultFaqs,
    site: {
      name: defaultSiteConfig.name,
      tagline: defaultSiteConfig.tagline,
      description: defaultSiteConfig.description,
      whatsappNumber: defaultSiteConfig.whatsappNumber,
      email: defaultSiteConfig.email,
      instagram: defaultSiteConfig.instagramUrl,
      shopee: defaultSiteConfig.shopeeStoreUrl,
      address: defaultSiteConfig.address,
      operationalHours: defaultSiteConfig.operationalHours,
      whatsappTemplates: {
        generalContact: defaultSiteConfig.whatsappTemplates.generalContact,
        uniformConsultation: defaultSiteConfig.whatsappTemplates.uniformConsultation,
      },
    },
    homePage: defaultHomePageContent,
    customUniformPage: defaultCustomUniformPageContent,
    masterData: defaultMasterData,
    institutionLogos: [],
    updatedAt: new Date().toISOString(),
  }
}

function mergeCmsData(parsed: Partial<CmsData> | null | undefined): CmsData {
  const fallback = createDefaultData()
  if (!parsed || parsed.schemaVersion !== SCHEMA_VERSION) {
    return fallback
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    products: Array.isArray(parsed.products) ? parsed.products : fallback.products,
    portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : fallback.portfolio,
    testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : fallback.testimonials,
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : fallback.faqs,
    site: parsed.site
      ? {
          ...fallback.site,
          ...parsed.site,
          whatsappTemplates: {
            ...fallback.site.whatsappTemplates,
            ...(parsed.site.whatsappTemplates ?? {}),
          },
        }
      : fallback.site,
    homePage: parsed.homePage
      ? {
          ...fallback.homePage,
          ...parsed.homePage,
          hero: { ...fallback.homePage.hero, ...(parsed.homePage.hero ?? {}) },
          categorySection: {
            ...fallback.homePage.categorySection,
            ...(parsed.homePage.categorySection ?? {}),
          },
          featuredSection: {
            ...fallback.homePage.featuredSection,
            ...(parsed.homePage.featuredSection ?? {}),
          },
          customUniform: {
            ...fallback.homePage.customUniform,
            ...(parsed.homePage.customUniform ?? {}),
          },
          processTimeline: {
            ...fallback.homePage.processTimeline,
            ...(parsed.homePage.processTimeline ?? {}),
          },
          whyBenhur: {
            ...fallback.homePage.whyBenhur,
            ...(parsed.homePage.whyBenhur ?? {}),
          },
          portfolioSection: {
            ...fallback.homePage.portfolioSection,
            ...(parsed.homePage.portfolioSection ?? {}),
          },
          faqSection: {
            ...fallback.homePage.faqSection,
            ...(parsed.homePage.faqSection ?? {}),
          },
          finalCta: {
            ...fallback.homePage.finalCta,
            ...(parsed.homePage.finalCta ?? {}),
          },
        }
      : fallback.homePage,
    customUniformPage: parsed.customUniformPage
      ? {
          ...fallback.customUniformPage,
          ...parsed.customUniformPage,
          hero: { ...fallback.customUniformPage.hero, ...(parsed.customUniformPage.hero ?? {}) },
          configurator: {
            ...fallback.customUniformPage.configurator,
            ...(parsed.customUniformPage.configurator ?? {}),
          },
          process: {
            ...fallback.customUniformPage.process,
            ...(parsed.customUniformPage.process ?? {}),
          },
          portfolioSection: {
            ...fallback.customUniformPage.portfolioSection,
            ...(parsed.customUniformPage.portfolioSection ?? {}),
          },
          inquiryForm: {
            ...fallback.customUniformPage.inquiryForm,
            ...(parsed.customUniformPage.inquiryForm ?? {}),
          },
          faqSection: {
            ...fallback.customUniformPage.faqSection,
            ...(parsed.customUniformPage.faqSection ?? {}),
          },
        }
      : fallback.customUniformPage,
    masterData: parsed.masterData
      ? {
          categories: Array.isArray(parsed.masterData.categories)
            ? parsed.masterData.categories
            : fallback.masterData.categories,
          badges: Array.isArray(parsed.masterData.badges)
            ? parsed.masterData.badges
            : fallback.masterData.badges,
          sizePresets: Array.isArray(parsed.masterData.sizePresets)
            ? parsed.masterData.sizePresets
            : fallback.masterData.sizePresets,
          clientTypes: Array.isArray(parsed.masterData.clientTypes)
            ? parsed.masterData.clientTypes
            : fallback.masterData.clientTypes,
          uniformColors: Array.isArray(parsed.masterData.uniformColors)
            ? parsed.masterData.uniformColors
            : fallback.masterData.uniformColors,
          uniformDeadlines: Array.isArray(parsed.masterData.uniformDeadlines)
            ? parsed.masterData.uniformDeadlines
            : fallback.masterData.uniformDeadlines,
        }
      : fallback.masterData,
    institutionLogos: Array.isArray(parsed.institutionLogos)
      ? parsed.institutionLogos
      : fallback.institutionLogos,
    updatedAt: parsed.updatedAt || fallback.updatedAt,
  }
}

interface CmsContextValue {
  data: CmsData
  isSaving: boolean
  isDataLoading: boolean
  dataLoadError: string | null
  reloadFromDatabase: () => Promise<void>
  lastSavedAt: string
  notification: { message: string; kind: ToastKind } | null
  dismissNotification: () => void
  saveProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  savePortfolio: (project: PortfolioProject) => void
  deletePortfolio: (id: string) => void
  saveTestimonial: (testimonial: Testimonial) => void
  deleteTestimonial: (id: string) => void
  saveFaqs: (faqs: FaqCategory[]) => void
  saveSiteConfig: (site: EditableSiteConfig) => void
  saveHomePage: (homePage: HomePageContent) => void
  saveCustomUniformPage: (customUniformPage: CustomUniformPageContent) => void
  saveMasterData: (masterData: MasterData) => void
  saveInstitutionLogos: (logos: InstitutionLogo[]) => void
  buildWhatsAppUrl: (message: string) => string
  getShopeeUrl: (productUrl?: string) => string
  resetToDefaults: () => Promise<void>
  importCmsData: (jsonString: string) => boolean
}

const CmsContext = createContext<CmsContextValue | null>(null)

export function CmsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CmsData>(createDefaultData)
  const [isSaving, setIsSaving] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(true)
  const [dataLoadError, setDataLoadError] = useState<string | null>(null)
  const [notification, setNotification] = useState<CmsContextValue['notification']>(null)

  const reloadFromDatabase = useCallback(async () => {
    setIsDataLoading(true)
    try {
      const response = await fetch('/api/cms')
      if (response.status === 404) throw new Error('Database CMS belum memiliki konten. Masuk CMS untuk menginisialisasi konten pertama.')
      if (!response.ok) throw new Error(`Gagal memuat CMS (${response.status})`)
      const remote = await response.json() as Partial<CmsData>
      setData(mergeCmsData(remote))
      setDataLoadError(null)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Gagal memuat data dari database.'
      setDataLoadError(message)
      setNotification({ message, kind: 'error' })
    } finally { setIsDataLoading(false) }
  }, [])

  useEffect(() => { void reloadFromDatabase() }, [reloadFromDatabase])

  const persist = useCallback((next: CmsData, operation = 'Perubahan data') => {
    const stamped: CmsData = { ...next, updatedAt: new Date().toISOString() }
    setData(stamped)
    setIsSaving(true)
    fetch('/api/cms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stamped),
    })
      .then(async (response) => {
        if (!response.ok) {
          const body = (await response.json().catch(() => ({}))) as { error?: string }
          throw new Error(body.error || `Server merespons ${response.status}`)
        }
        setDataLoadError(null)
        setNotification({ message: `${operation} berhasil disimpan ke database.`, kind: 'success' })
      })
      .catch((error: unknown) => {
        const reason = error instanceof Error ? ` (${error.message})` : ''
        setNotification({
          message: `${operation} gagal disimpan ke database${reason}. Memuat ulang data tersimpan.`,
          kind: 'error',
        })
        void reloadFromDatabase()
      })
      .finally(() => {
        setIsSaving(false)
      })
  }, [reloadFromDatabase])

  const saveProduct = useCallback(
    (product: Product) => {
      const exists = data.products.some((p) => p.id === product.id)
      const nextProducts = exists
        ? data.products.map((p) => (p.id === product.id ? product : p))
        : [product, ...data.products]
      persist({ ...data, products: nextProducts }, exists ? 'Produk diperbarui' : 'Produk dibuat')
    },
    [data, persist]
  )

  const deleteProduct = useCallback(
    (id: string) => {
      persist({ ...data, products: data.products.filter((p) => p.id !== id) }, 'Produk dihapus')
    },
    [data, persist]
  )

  const savePortfolio = useCallback(
    (project: PortfolioProject) => {
      const exists = data.portfolio.some((p) => p.id === project.id)
      const nextPortfolio = exists
        ? data.portfolio.map((p) => (p.id === project.id ? project : p))
        : [project, ...data.portfolio]
      persist({ ...data, portfolio: nextPortfolio }, exists ? 'Portofolio diperbarui' : 'Portofolio dibuat')
    },
    [data, persist]
  )

  const deletePortfolio = useCallback(
    (id: string) => {
      persist({ ...data, portfolio: data.portfolio.filter((p) => p.id !== id) }, 'Portofolio dihapus')
    },
    [data, persist]
  )

  const saveTestimonial = useCallback(
    (testimonial: Testimonial) => {
      const exists = data.testimonials.some((t) => t.id === testimonial.id)
      const nextTestimonials = exists
        ? data.testimonials.map((t) => (t.id === testimonial.id ? testimonial : t))
        : [testimonial, ...data.testimonials]
      persist({ ...data, testimonials: nextTestimonials }, exists ? 'Testimoni diperbarui' : 'Testimoni dibuat')
    },
    [data, persist]
  )

  const deleteTestimonial = useCallback(
    (id: string) => {
      persist({ ...data, testimonials: data.testimonials.filter((t) => t.id !== id) }, 'Testimoni dihapus')
    },
    [data, persist]
  )

  const saveFaqs = useCallback(
    (faqs: FaqCategory[]) => {
      persist({ ...data, faqs }, 'FAQ diperbarui')
    },
    [data, persist]
  )

  const saveSiteConfig = useCallback(
    (site: EditableSiteConfig) => {
      persist({ ...data, site }, 'Pengaturan situs diperbarui')
    },
    [data, persist]
  )

  const saveHomePage = useCallback(
    (homePage: HomePageContent) => {
      persist({ ...data, homePage }, 'Konten beranda diperbarui')
    },
    [data, persist]
  )

  const saveCustomUniformPage = useCallback(
    (customUniformPage: CustomUniformPageContent) => {
      persist({ ...data, customUniformPage }, 'Konten seragam custom diperbarui')
    },
    [data, persist]
  )

  const saveMasterData = useCallback(
    (masterData: MasterData) => {
      persist({ ...data, masterData }, 'Data master diperbarui')
    },
    [data, persist]
  )

  const saveInstitutionLogos = useCallback(
    (institutionLogos: InstitutionLogo[]) => {
      persist({ ...data, institutionLogos }, 'Logo instansi diperbarui')
    },
    [data, persist]
  )

  const buildWhatsAppUrl = useCallback(
    (message: string) => {
      const number = data.site.whatsappNumber.trim()
      const encoded = encodeURIComponent(message)
      if (!number) {
        console.warn('[Batik Benhur] whatsappNumber is not configured; falling back to wa.me/?text=')
        return `https://wa.me/?text=${encoded}`
      }
      return `https://wa.me/${number}?text=${encoded}`
    },
    [data.site.whatsappNumber]
  )

  const getShopeeUrl = useCallback(
    (productUrl?: string) => {
      return productUrl?.trim() || data.site.shopee || defaultSiteConfig.shopeeStoreUrl
    },
    [data.site.shopee]
  )

  const resetToDefaults = useCallback(async () => {
    const defaults = createDefaultData()
    persist(defaults, 'Konten CMS dikembalikan ke default')
  }, [persist])

  const importCmsData = useCallback(
    (jsonString: string) => {
      try {
        const parsed = JSON.parse(jsonString) as Partial<CmsData>
        const next = mergeCmsData({ ...parsed, schemaVersion: SCHEMA_VERSION })
        persist(next)
        return true
      } catch {
        return false
      }
    },
    [persist]
  )

  return (
    <CmsContext.Provider
      value={{
        data,
        isSaving,
        isDataLoading,
        dataLoadError,
        reloadFromDatabase,
        lastSavedAt: data.updatedAt,
        notification,
        dismissNotification: () => setNotification(null),
        saveProduct,
        deleteProduct,
        savePortfolio,
        deletePortfolio,
        saveTestimonial,
        deleteTestimonial,
        saveFaqs,
        saveSiteConfig,
        saveHomePage,
        saveCustomUniformPage,
        saveMasterData,
        saveInstitutionLogos,
        buildWhatsAppUrl,
        getShopeeUrl,
        resetToDefaults,
        importCmsData,
      }}
    >
      {children}
    </CmsContext.Provider>
  )
}

export function useCms() {
  const ctx = useContext(CmsContext)
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider')
  }
  return ctx
}
