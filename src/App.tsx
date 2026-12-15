import { BrowserRouter, Routes, Route, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CmsProvider } from '@/context/CmsContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { lazy, Suspense } from 'react'
import { useCms } from '@/context/CmsContext'
import { Toast } from '@/components/Toast'
import { handleAuthCallback } from '@netlify/identity'
import { useEffect } from 'react'

function CmsNotifications() {
  const { notification, dismissNotification } = useCms()
  if (!notification) return null
  return (
    <Toast
      message={notification.message}
      kind={notification.kind}
      onDismiss={dismissNotification}
    />
  )
}

function CmsDataGate({ children }: { children: React.ReactNode }) {
  const { isDataLoading, dataLoadError, reloadFromDatabase } = useCms()
  const location = useLocation()
  if (isDataLoading) return <PageLoader />
  if (dataLoadError && !location.pathname.startsWith('/cms')) return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-6 text-center">
      <div className="max-w-md"><h1 className="font-serif text-2xl text-navy-900 mb-2">Konten belum tersedia</h1><p className="text-sm text-ink-muted mb-5">{dataLoadError}</p><button className="btn-primary" onClick={() => void reloadFromDatabase()}>Coba Lagi</button></div>
    </div>
  )
  return <>{children}</>
}

function IdentityCallbackHandler() {
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => {
    let active = true
    void handleAuthCallback().then((result) => {
      if (!active || !result) return
      if (result.type === 'invite' && result.token) {
        navigate(`/cms?identity=invite&token=${encodeURIComponent(result.token)}`, { replace: true })
      } else if (result.type === 'recovery') {
        navigate('/cms?identity=recovery', { replace: true })
      } else if (result.user) {
        navigate('/cms', { replace: true })
      }
    }).catch(() => undefined)
    return () => { active = false }
  }, [location.key, navigate])
  return null
}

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
const CmsUsersPage = lazy(() => import('@/pages/cms/CmsUsersPage'))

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
        <IdentityCallbackHandler />
        <CmsNotifications />
        <CmsDataGate>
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
              <Route path="users" element={<CmsUsersPage />} />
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
        </CmsDataGate>
      </CmsProvider>
    </BrowserRouter>
  )
}
