import { useCallback, useEffect, useState } from 'react'
import { requestPasswordRecovery } from '@netlify/identity'
import { Loader2, Plus, RefreshCw, Shield, Trash2 } from 'lucide-react'
import { useCms } from '@/context/CmsContext'

interface CmsUser {
  id: string
  email: string
  name: string
  roles: string[]
  confirmed: boolean
  lastSignInAt: string | null
}

export default function CmsUsersPage() {
  const { data } = useCms()
  const [users, setUsers] = useState<CmsUser[]>([])
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('cms-admin')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const loadUsers = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/cms-users')
      const result = await response.json() as CmsUser[] | { error?: string }
      if (!response.ok) throw new Error(!Array.isArray(result) ? result.error : 'Gagal memuat akun.')
      setUsers(result as CmsUser[])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat akun.')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { document.title = `Manajemen User | ${data.site.name} CMS`; void loadUsers() }, [data.site.name, loadUsers])

  async function createUser(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true); setError(''); setNotice('')
    try {
      const response = await fetch('/api/cms-users', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, role }),
      })
      const result = await response.json() as { error?: string; email?: string }
      if (!response.ok) throw new Error(result.error || 'Pembuatan akun gagal.')
      await requestPasswordRecovery(result.email || email)
      setNotice(`Akun dibuat. Link untuk memilih password dikirim ke ${result.email || email}.`)
      setEmail(''); setName(''); setRole('cms-admin')
      await loadUsers()
    } catch (err) { setError(err instanceof Error ? err.message : 'Pembuatan akun gagal.') }
    finally { setBusy(false) }
  }

  async function changeRole(user: CmsUser, nextRole: string) {
    setBusy(true); setError(''); setNotice('')
    try {
      const response = await fetch('/api/cms-users', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, role: nextRole }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || 'Perubahan role gagal.')
      setNotice('Role diperbarui. Akses baru berlaku setelah akun tersebut login kembali atau menyegarkan sesi.')
      await loadUsers()
    } catch (err) { setError(err instanceof Error ? err.message : 'Perubahan role gagal.') }
    finally { setBusy(false) }
  }

  async function removeUser(user: CmsUser) {
    if (!window.confirm(`Hapus akses akun ${user.email}?`)) return
    setBusy(true); setError(''); setNotice('')
    try {
      const response = await fetch('/api/cms-users', {
        method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: user.id }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || 'Penghapusan akun gagal.')
      setNotice(`Akses ${user.email} dihapus.`)
      await loadUsers()
    } catch (err) { setError(err instanceof Error ? err.message : 'Penghapusan akun gagal.') }
    finally { setBusy(false) }
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="font-serif text-3xl text-navy-900">Manajemen User</h1>
        <p className="font-sans text-sm text-ink-muted">Hanya super admin yang dapat menambahkan akun, mengubah role, dan mencabut akses CMS.</p>
      </div>
      {notice && <div role="status" className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{notice}</div>}
      {error && <div role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</div>}

      <form onSubmit={createUser} className="bb-card p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        <label className="text-xs font-semibold text-navy-900">Nama<input className="input-field mt-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama admin" /></label>
        <label className="text-xs font-semibold text-navy-900">Email<input className="input-field mt-1" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="text-xs font-semibold text-navy-900">Role<select className="input-field mt-1" value={role} onChange={(e) => setRole(e.target.value)}><option value="cms-admin">CMS Admin</option><option value="super-admin">Super Admin</option></select></label>
        <button disabled={busy} className="btn-primary"><Plus size={15} /> Tambah Akun</button>
        <p className="md:col-span-4 text-xs text-ink-muted">Akun dibuat dengan password acak. Netlify Identity mengirim email pemulihan agar pemilik akun menetapkan password sendiri.</p>
      </form>

      <section className="bb-card overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-cream-200">
          <h2 className="font-serif text-xl text-navy-900">Akun Identity</h2>
          <button type="button" onClick={() => void loadUsers()} className="btn-secondary min-h-9 px-3 text-xs"><RefreshCw size={13} /> Muat Ulang</button>
        </div>
        {loading ? <div className="p-8 text-center"><Loader2 size={20} className="animate-spin inline" /></div> : users.length === 0 ? <p className="p-8 text-sm text-center text-ink-muted">Belum ada akun.</p> : (
          <div className="divide-y divide-cream-200">
            {users.map((user) => (
              <div key={user.id} className="p-4 flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex-1 min-w-0"><p className="font-semibold text-navy-900 truncate">{user.name || user.email}</p><p className="text-xs text-ink-muted">{user.email} · {user.confirmed ? 'terverifikasi' : 'belum verifikasi'}</p></div>
                <div className="flex items-center gap-2"><Shield size={14} className="text-soga-500"/><select aria-label={`Role ${user.email}`} disabled={busy} className="input-field min-h-9 py-1 text-sm" value={user.roles.includes('super-admin') ? 'super-admin' : 'cms-admin'} onChange={(e) => void changeRole(user, e.target.value)}><option value="cms-admin">CMS Admin</option><option value="super-admin">Super Admin</option></select></div>
                <button type="button" disabled={busy} onClick={() => void removeUser(user)} className="p-2 text-status-error hover:bg-red-50 rounded" aria-label={`Hapus akses ${user.email}`}><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
