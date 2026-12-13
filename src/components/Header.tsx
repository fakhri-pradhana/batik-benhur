import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useCms } from '@/context/CmsContext'
import Logo from '@/components/Logo'
import ShopeeButton from '@/components/ShopeeButton'

export default function Header() {
  const { data } = useCms()
  const categories = data.masterData.categories
  const navLinks = [
    { label: 'Home', to: '/' },
    {
      label: 'Koleksi',
      to: '/shop',
      children: [
        { label: 'Semua Koleksi', to: '/shop' },
        ...categories.map((c) => ({ label: c.label, to: `/shop/${c.id}` })),
      ],
    },
    { label: 'Seragam Custom', to: '/custom-uniform' },
    { label: 'Tentang Kami', to: '/about' },
    { label: 'Kontak', to: '/contact' },
  ]
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopDropdown, setShopDropdown] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMobileOpen(false)
    setShopDropdown(false)
  }, [location.pathname])

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopDropdown(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-40 bg-navy-800 text-cream-100 bb-on-navy border-b border-cream-100/10">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Logo variant="on-navy" />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.to} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShopDropdown((v) => !v)}
                    className="flex items-center gap-1 font-sans text-sm font-medium text-cream-100/85 hover:text-gold-300 transition-colors rounded-md py-1"
                    aria-expanded={shopDropdown}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${shopDropdown ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {shopDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white text-navy-900 border border-cream-200 rounded-xl shadow-bb-md overflow-hidden z-50 animate-fade-in">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          end={child.to === '/shop'}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 font-sans text-sm transition-colors ${
                              isActive
                                ? 'bg-navy-50 text-navy-800 font-semibold'
                                : 'text-ink-muted hover:bg-cream-50 hover:text-navy-900'
                            }`
                          }
                          onClick={() => setShopDropdown(false)}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `font-sans text-sm font-medium transition-colors py-1 rounded-sm ${
                      isActive
                        ? 'text-gold-300 border-b-2 border-gold-500 font-semibold'
                        : 'text-cream-100/85 hover:text-gold-300'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/custom-uniform"
              className="hidden sm:inline-block lg:hidden font-sans text-sm font-medium text-cream-100/90 hover:text-gold-300 transition-colors"
            >
              Seragam Custom
            </Link>

            <ShopeeButton
              placement="navbar"
              label="Belanja di Shopee"
              size="sm"
              className="hidden sm:inline-flex"
            />

            <button
              className="lg:hidden p-2 text-cream-100 hover:text-gold-300 transition-colors rounded-md"
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-navy-900/60 lg:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="fixed top-16 left-0 bottom-0 z-50 w-72 max-w-[85vw] bg-navy-800 text-cream-100 bb-on-navy lg:hidden flex flex-col animate-slide-in shadow-bb-lg overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Mobile"
          >
            <nav className="flex-1 py-4 px-5">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `block py-3 font-sans font-medium border-b border-cream-100/10 ${
                    isActive ? 'text-gold-300 font-semibold' : 'text-cream-100'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                end
                className={({ isActive }) =>
                  `block py-3 font-sans font-medium border-b border-cream-100/10 ${
                    isActive ? 'text-gold-300 font-semibold' : 'text-cream-100'
                  }`
                }
              >
                Semua Koleksi
              </NavLink>
              <div className="pl-4">
                {categories.map((s) => (
                  <NavLink
                    key={s.id}
                    to={`/shop/${s.id}`}
                    className={({ isActive }) =>
                      `block py-2.5 font-sans text-sm border-b border-cream-100/5 ${
                        isActive ? 'text-gold-300 font-semibold' : 'text-cream-100/75'
                      }`
                    }
                  >
                    {s.label}
                  </NavLink>
                ))}
              </div>
              {[
                { label: 'Seragam Custom', to: '/custom-uniform' },
                { label: 'Tentang Kami', to: '/about' },
                { label: 'Kontak', to: '/contact' },
              ].map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `block py-3 font-sans font-medium border-b border-cream-100/10 ${
                      isActive ? 'text-gold-300 font-semibold' : 'text-cream-100'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <div className="p-5 border-t border-cream-100/10 space-y-3">
              <ShopeeButton
                placement="mobile_menu"
                label="Belanja di Shopee"
                size="sm"
                className="w-full"
              />
              <Link
                to="/custom-uniform#konfigurator"
                className="btn-ghost-dark min-h-[44px] px-5 text-sm w-full"
              >
                Rancang Seragam
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
