import { admin } from '@netlify/identity'
import { cmsAuthorization, isSameOrigin } from './auth'

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json' },
})
const allowedRoles = new Set(['cms-admin', 'super-admin'])

export default async function handler(req: Request): Promise<Response> {
    const auth = await cmsAuthorization(req, 'super')
  if (auth.response) return auth.response
  try {
    if (req.method !== 'GET' && !isSameOrigin(req)) return json({ error: 'Origin tidak diizinkan.' }, 403)
    if (req.method === 'GET') {
      const users = await admin.listUsers({ perPage: 100 })
      return json(users.map((user) => ({
        id: user.id,
        email: user.email,
        name: user.name || user.userMetadata?.full_name || '',
        roles: user.roles || [],
        confirmed: Boolean(user.confirmedAt),
        lastSignInAt: user.lastSignInAt || null,
      })))
    }

    if (req.method === 'POST') {
      const body = await req.json() as { email?: string; name?: string; role?: string }
      const email = body.email?.trim().toLowerCase()
      const role = body.role || 'cms-admin'
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Email tidak valid.' }, 400)
      if (!allowedRoles.has(role)) return json({ error: 'Role tidak valid.' }, 400)
      const created = await admin.createUser({
        email,
        // User sets their own password from the recovery email sent by the UI.
        password: crypto.randomUUID() + crypto.randomUUID(),
        data: {
          app_metadata: { roles: role === 'super-admin' ? ['cms-admin', 'super-admin'] : ['cms-admin'] },
          user_metadata: { full_name: body.name?.trim() || email },
        },
      })
      return json({ id: created.id, email: created.email }, 201)
    }

    if (req.method === 'PATCH') {
      const body = await req.json() as { id?: string; role?: string }
      if (!body.id || !body.role || !allowedRoles.has(body.role)) return json({ error: 'User dan role wajib diisi.' }, 400)
      const target = await admin.getUser(body.id)
      const users = await admin.listUsers({ perPage: 100 })
      const superAdmins = users.filter((user) => user.roles?.includes('super-admin'))
      if (target.roles?.includes('super-admin') && body.role !== 'super-admin' && superAdmins.length <= 1) {
        return json({ error: 'Super admin terakhir tidak dapat diturunkan rolenya.' }, 409)
      }
      await admin.updateUser(body.id, {
        app_metadata: { ...(target.appMetadata || {}), roles: body.role === 'super-admin' ? ['cms-admin', 'super-admin'] : ['cms-admin'] },
      })
      return json({ ok: true, note: 'Perubahan role aktif setelah pengguna login kembali atau memperbarui sesi.' })
    }

    if (req.method === 'DELETE') {
      const body = await req.json() as { id?: string }
      if (!body.id) return json({ error: 'ID user wajib diisi.' }, 400)
      if (body.id === auth.user?.id) return json({ error: 'Akun yang sedang digunakan tidak dapat dihapus.' }, 409)
      const target = await admin.getUser(body.id)
      const users = await admin.listUsers({ perPage: 100 })
      if (target.roles?.includes('super-admin') && users.filter((user) => user.roles?.includes('super-admin')).length <= 1) {
        return json({ error: 'Super admin terakhir tidak dapat dihapus.' }, 409)
      }
      await admin.deleteUser(body.id)
      return json({ ok: true })
    }

    return json({ error: 'Method not allowed' }, 405)
  } catch (error) {
    console.error('[api/cms-users]', error)
    return json({ error: error instanceof Error ? error.message : 'Operasi user gagal.' }, 500)
  }
}
