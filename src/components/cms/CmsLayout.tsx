import { useEffect, useState, type ReactNode } from 'react'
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
  KeyRound,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import { acceptInvite, getUser, login, logout, onAuthChange, requestPasswordRecovery, updateUser, type User } from '@netlify/identity'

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
  { to: '/cms/users', label: 'Manajemen User', icon: Lock, superAdminOnly: true },
]

function CmsLoginGate({ onLogin, inviteToken, recoveryMode, onRecoveryComplete }: {
  onLogin: (user: User, mode: 'identity' | 'credentials') => void
  inviteToken: string | null
  recoveryMode: boolean
  onRecoveryComplete: () => void
}) {
  const [loginMode, setLoginMode] = useState<'identity' | 'credentials'>('identity')
  const [email, setEmail] = useState('pradhana.fakhri@gmail.com')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (recoveryMode || inviteToken) {
        if (newPassword.length < 12) throw new Error('Gunakan password minimal 12 karakter.')
        const user = inviteToken ? await acceptInvite(inviteToken, newPassword) : await updateUser({ password: newPassword })
        onRecoveryComplete()
        onLogin(user, 'identity')
      } else {
        if (loginMode === 'identity') {
          const user = await login(email.trim(), password)
          onLogin(user, 'identity')
        } else {
          const response = await fetch('/api/cms-auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          })
          const result = await response.json() as { user?: User; error?: string }
          if (!response.ok || !result.user) throw new Error(result.error || 'Autentikasi gagal.')
          onLogin(result.user, 'credentials')
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Autentikasi gagal.')
    } finally {
      setBusy(false)
    }
  }

  async function bootstrapSuperAdmin() {
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/bootstrap-admin', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'pradhana.fakhri@gmail.com' }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || 'Gagal menyiapkan akun.')
      await requestPasswordRecovery('pradhana.fakhri@gmail.com')
      setError('Link pengaturan password dikirim ke email pradhana.fakhri@gmail.com. Cek inbox/spam.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyiapkan akun super admin.')
    } finally {
      setBusy(false)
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
          {!recoveryMode && !inviteToken && <>
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-cream-100 p-1">
            <button type="button" onClick={() => { setLoginMode('identity'); setEmail('pradhana.fakhri@gmail.com'); setError('') }} className={`rounded-md px-3 py-2 font-sans text-xs transition-colors ${loginMode === 'identity' ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-muted hover:text-navy-900'}`}>Netlify Identity</button>
            <button type="button" onClick={() => { setLoginMode('credentials'); setEmail('admin@batikbenhur.com'); setError('') }} className={`rounded-md px-3 py-2 font-sans text-xs transition-colors ${loginMode === 'credentials' ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-muted hover:text-navy-900'}`}>Email &amp; password</button>
          </div>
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
          </>}
          {(recoveryMode || inviteToken) && <div>
            <label className="block font-sans text-xs font-medium text-ink-muted mb-1.5">Password Baru (minimal 12 karakter)</label>
            <input type="password" minLength={12} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full border border-cream-200 bg-white px-3.5 py-2.5" />
          </div>}

          {error && (
            <p className="font-sans text-xs text-status-error bg-red-50 border border-status-error px-3 py-2">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn-primary w-full flex items-center justify-center gap-2">
            <Lock size={15} />
            {busy ? 'Memproses…' : (recoveryMode || inviteToken ? 'Simpan Password' : 'Masuk ke CMS')}
          </button>
        </form>

        {!recoveryMode && !inviteToken && <div className="mt-4 space-y-3">
          {loginMode === 'identity' && <button type="button" disabled={busy} onClick={async () => {
            setBusy(true)
            setError('')
            try { await requestPasswordRecovery(email.trim()); setError('Link reset password dikirim. Periksa email dan folder spam.') }
            catch (err) { setError(err instanceof Error ? err.message : 'Gagal mengirim link reset password.') }
            finally { setBusy(false) }
          }} className="w-full text-center font-sans text-xs text-navy-800 hover:underline">Lupa password?</button>}
          {loginMode === 'identity' && <button type="button" disabled={busy} onClick={bootstrapSuperAdmin} className="w-full border border-cream-200 px-3 py-2.5 font-sans text-xs text-soga-700 hover:bg-cream-100 disabled:opacity-50">
            <KeyRound size={13} className="inline mr-1" /> Siapkan akun super admin pertama
          </button>}
        </div>}
        <div className="mt-5 pt-4 border-t border-cream-200 text-center">
          <p className="font-sans text-xs text-ink-muted">{loginMode === 'identity' ? 'Login memakai akun Netlify Identity.' : 'Login memakai credential server yang dikonfigurasi di environment.'}</p>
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
  const [user, setUser] = useState<User | null>(null)
  const [authMode, setAuthMode] = useState<'identity' | 'credentials' | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [recoveryMode, setRecoveryMode] = useState(() => new URLSearchParams(window.location.search).get('identity') === 'recovery')
  const [inviteToken, setInviteToken] = useState<string | null>(() => new URLSearchParams(window.location.search).get('identity') === 'invite' ? new URLSearchParams(window.location.search).get('token') : null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { data, isSaving, lastSavedAt } = useCms()

  useEffect(() => {
    let alive = true
    const unsubscribe = onAuthChange((event, authUser) => {
      if (!alive) return
      if (authUser) {
        setUser(authUser)
        setAuthMode('identity')
      }
      if (event === 'recovery') setRecoveryMode(true)
    })
    void (async () => {
      try {
        const identityUser = await getUser()
        if (identityUser) {
          if (alive) { setUser(identityUser); setAuthMode('identity') }
        } else {
          const response = await fetch('/api/cms-auth', { cache: 'no-store' })
          if (response.ok) {
            const result = await response.json() as { user: User; authMode: 'credentials' }
            if (alive) { setUser(result.user); setAuthMode(result.authMode) }
          }
        }
      } catch {
        if (alive) { setUser(null); setAuthMode(null) }
      } finally { if (alive) setAuthLoading(false) }
    })()
    return () => { alive = false; unsubscribe() }
  }, [])

  if (authLoading) return <div className="min-h-screen flex items-center justify-center text-sm text-ink-muted">Memeriksa sesi…</div>
  const acceptLogin = (authenticatedUser: User, mode: 'identity' | 'credentials') => { setUser(authenticatedUser); setAuthMode(mode) }
  if (recoveryMode || inviteToken) return <CmsLoginGate onLogin={acceptLogin} inviteToken={inviteToken} recoveryMode={recoveryMode} onRecoveryComplete={() => { setRecoveryMode(false); setInviteToken(null); window.history.replaceState({}, '', '/cms') }} />
  if (!user) return <CmsLoginGate onLogin={acceptLogin} inviteToken={null} recoveryMode={false} onRecoveryComplete={() => undefined} />
  const roles = user.roles || []
  const hasCmsAccess = roles.includes('cms-admin') || roles.includes('super-admin')
  if (!hasCmsAccess) return <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center p-6"><p>Akun ini belum memiliki akses CMS.</p><button onClick={() => void logout().then(() => { setUser(null); setAuthMode(null) })} className="btn-secondary">Keluar</button></div>

  function handleLogout() {
    if (authMode === 'credentials') {
      void fetch('/api/cms-auth', { method: 'DELETE' }).finally(() => { setUser(null); setAuthMode(null) })
    } else {
      void logout().then(() => { setUser(null); setAuthMode(null) })
    }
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
          {navItems.filter((item) => !item.superAdminOnly || roles.includes('super-admin')).map((item) => (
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
