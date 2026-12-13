import { useState, type ReactNode } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Home,
  Shirt,
  Package,
  Images,
  Database,
  Briefcase,
  MessageSquareQuote,
  HelpCircle,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Lock,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { useCms } from '@/context/CmsContext'

const AUTH_KEY = 'batik_benhur_cms_auth'
const DEMO_EMAIL = 'admin@batikbenhur.com'
const DEMO_PASS = 'batikbenhur2026'

const navItems = [
  { to: '/cms', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/cms/homepage', label: 'HomePage', icon: Home },
  { to: '/cms/custom-uniform', label: 'Custom Uniform', icon: Shirt },
  { to: '/cms/products', label: 'Produk', icon: Package },
  { to: '/cms/master-data', label: 'Master Data', icon: Database },
  { to: '/cms/media', label: 'Galeri Media', icon: Images },
  { to: '/cms/portfolio', label: 'Portofolio', icon: Briefcase },
  { to: '/cms/testimonials', label: 'Testimoni', icon: MessageSquareQuote },
  { to: '/cms/faq', label: 'FAQ', icon: HelpCircle },
  { to: '/cms/settings', label: 'Pengaturan Situs', icon: Settings },
]

function CmsLoginGate({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASS)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email.trim() === DEMO_EMAIL && password === DEMO_PASS) {
      sessionStorage.setItem(AUTH_KEY, '1')
      onLogin()
    } else {
      setError('Email atau password tidak sesuai.')
    }
  }

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-cream-50 border border-cream-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-navy-800 flex items-center justify-center rounded-sm">
            <span className="font-serif text-cream-50 font-bold text-xl">B</span>
          </div>
          <div>
            <h1 className="font-serif text-2xl text-navy-900 leading-tight">Batik Benhur CMS</h1>
            <p className="font-sans text-xs text-ink-muted">Panel Manajemen Konten</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-sans text-xs font-medium text-ink-muted mb-1.5">
              Email Admin
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              className="w-full border border-cream-200 bg-white px-3.5 py-2.5 font-sans text-sm text-navy-900 focus:outline-none focus:border-navy-500"
              required
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-medium text-ink-muted mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              className="w-full border border-cream-200 bg-white px-3.5 py-2.5 font-sans text-sm text-navy-900 focus:outline-none focus:border-navy-500"
              required
            />
          </div>

          {error && (
            <p className="font-sans text-xs text-status-error bg-red-50 border border-status-error px-3 py-2">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            <Lock size={15} />
            Masuk ke CMS
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-cream-200 text-center">
          <p className="font-sans text-xs text-ink-muted">
            Demo: <code className="text-ink-muted">{DEMO_EMAIL}</code> /{' '}
            <code className="text-ink-muted">{DEMO_PASS}</code>
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-1 font-sans text-xs text-soga-500 hover:underline mt-2"
          >
            Kembali ke Website Utama <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function CmsLayout({ children }: { children?: ReactNode }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(AUTH_KEY) === '1')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { data, isSaving, lastSavedAt } = useCms()

  if (!authed) {
    return <CmsLoginGate onLogin={() => setAuthed(true)} />
  }

  function handleLogout() {
    sessionStorage.removeItem(AUTH_KEY)
    setAuthed(false)
  }

  const formattedSaved = new Date(lastSavedAt).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="min-h-screen bg-cream-100 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-navy-900/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-navy-800 text-cream-100 bb-on-navy flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-cream-100/15">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gold-500 flex items-center justify-center rounded-md">
              <span className="font-serif text-navy-900 font-bold text-lg">
                {data.site.name.charAt(0).toUpperCase() || 'B'}
              </span>
            </div>
            <div>
              <p className="font-serif text-base font-semibold leading-tight text-cream-100">{data.site.name}</p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-gold-300/80">
                CMS Admin
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-cream-50/70 hover:text-cream-50"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 py-5 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 font-sans text-sm rounded-xl transition-colors ${
                  isActive
                    ? 'bg-gold-500 text-navy-900 font-semibold'
                    : 'text-cream-100/75 hover:bg-cream-100/10 hover:text-cream-100'
                }`
              }
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-cream-50/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 font-sans text-xs text-cream-50/80 hover:text-cream-50 hover:bg-cream-50/10 rounded-sm transition-colors"
          >
            <span>Buka Website Utama</span>
            <ExternalLink size={14} />
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 font-sans text-xs text-cream-50/60 hover:text-cream-50 hover:bg-cream-50/10 rounded-sm transition-colors"
          >
            <LogOut size={14} />
            Keluar CMS
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-cream-50 border-b border-cream-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-navy-900 hover:bg-navy-700/5 rounded-sm"
              aria-label="Buka menu"
            >
              <Menu size={20} />
            </button>
            <span className="font-sans text-xs uppercase tracking-widest text-ink-muted">
              URL CMS: <code className="text-soga-500 font-semibold">/cms</code>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 font-sans text-xs text-ink-muted">
              {isSaving ? (
                <>
                  <Loader2 size={14} className="animate-spin text-soga-500" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={14} className="text-status-success" />
                  <span className="hidden sm:inline">Tersimpan ({formattedSaved})</span>
                </>
              )}
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-navy-800 rounded-full px-4 py-1.5 font-sans text-xs font-semibold text-navy-800 hover:bg-navy-50 transition-colors"
            >
              Lihat Toko <ExternalLink size={12} />
            </a>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  )
}
