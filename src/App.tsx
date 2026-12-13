import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { CmsProvider } from '@/context/CmsContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { lazy, Suspense } from 'react'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ShopPage = lazy(() => import('@/pages/ShopPage'))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'))
const CustomUniformPage = lazy(() => import('@/pages/CustomUniformPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))

const CmsLayout = lazy(() => import('@/components/cms/CmsLayout'))
const CmsDashboardPage = lazy(() => import('@/pages/cms/CmsDashboardPage'))
const CmsHomePage = lazy(() => import('@/pages/cms/CmsHomePage'))
const CmsCustomUniformPage = lazy(() => import('@/pages/cms/CmsCustomUniformPage'))
const CmsProductsPage = lazy(() => import('@/pages/cms/CmsProductsPage'))
const CmsMasterDataPage = lazy(() => import('@/pages/cms/CmsMasterDataPage'))
const CmsMediaPage = lazy(() => import('@/pages/cms/CmsMediaPage'))
const CmsPortfolioPage = lazy(() => import('@/pages/cms/CmsPortfolioPage'))
const CmsTestimonialsPage = lazy(() => import('@/pages/cms/CmsTestimonialsPage'))
const CmsFaqPage = lazy(() => import('@/pages/cms/CmsFaqPage'))
const CmsSettingsPage = lazy(() => import('@/pages/cms/CmsSettingsPage'))

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-navy-800 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="font-sans text-sm text-ink-muted">Memuat halaman...</p>
      </div>
    </div>
  )
}

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-4">
        <p className="font-serif text-6xl text-navy-300 mb-4">404</p>
        <h1 className="font-serif text-2xl text-navy-900 mb-2">Halaman Tidak Ditemukan</h1>
        <p className="font-sans text-ink-muted mb-6">Maaf, halaman yang Anda cari tidak tersedia.</p>
        <a href="/" className="btn-primary">Kembali ke Beranda</a>
      </div>
    </div>
  )
}

function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CmsProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* CMS routes at /cms */}
            <Route path="/cms" element={<CmsLayout />}>
              <Route index element={<CmsDashboardPage />} />
              <Route path="homepage" element={<CmsHomePage />} />
              <Route path="custom-uniform" element={<CmsCustomUniformPage />} />
              <Route path="products" element={<CmsProductsPage />} />
              <Route path="master-data" element={<CmsMasterDataPage />} />
              <Route path="media" element={<CmsMediaPage />} />
              <Route path="portfolio" element={<CmsPortfolioPage />} />
              <Route path="testimonials" element={<CmsTestimonialsPage />} />
              <Route path="faq" element={<CmsFaqPage />} />
              <Route path="settings" element={<CmsSettingsPage />} />
            </Route>

            {/* Storefront routes */}
            <Route element={<StorefrontLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:categorySlug" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/custom-uniform" element={<CustomUniformPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </CmsProvider>
    </BrowserRouter>
  )
}
