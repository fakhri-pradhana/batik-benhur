import { admin } from '@netlify/identity'
import { isSameOrigin } from './auth'

const INITIAL_SUPER_ADMIN = 'pradhana.fakhri@gmail.com'
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json' },
})

// One-address bootstrap only. The user still must control the mailbox to set
// the password using the password-recovery flow initiated by the login screen.
export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  if (!isSameOrigin(req)) return json({ error: 'Origin tidak diizinkan.' }, 403)
  try {
    const body = await req.json() as { email?: string }
    if (body.email?.trim().toLowerCase() !== INITIAL_SUPER_ADMIN) return json({ error: 'Bootstrap email tidak diizinkan.' }, 403)

    const users = await admin.listUsers({ perPage: 100 })
    const existing = users.find((user) => user.email?.toLowerCase() === INITIAL_SUPER_ADMIN)
    if (existing && !existing.confirmedAt) {
      return json({ error: 'Akun email ini belum terverifikasi. Selesaikan verifikasi melalui Netlify Identity terlebih dahulu.' }, 409)
    }
    if (existing) {
      await admin.updateUser(existing.id, {
        app_metadata: { ...(existing.appMetadata || {}), roles: ['cms-admin', 'super-admin'] },
      })
      return json({ email: INITIAL_SUPER_ADMIN, created: false, message: 'Role super-admin ditetapkan. Silakan minta reset password untuk masuk.' })
    }

    await admin.createUser({
      email: INITIAL_SUPER_ADMIN,
      password: crypto.randomUUID() + crypto.randomUUID(),
      data: {
        app_metadata: { roles: ['cms-admin', 'super-admin'] },
        user_metadata: { full_name: 'Pradhana Fakhri' },
      },
    })
    return json({ email: INITIAL_SUPER_ADMIN, created: true, message: 'Akun super admin dibuat. Silakan cek email untuk mengatur password.' }, 201)
  } catch (error) {
    console.error('[api/bootstrap-admin]', error)
    return json({ error: error instanceof Error ? error.message : 'Bootstrap gagal.' }, 500)
  }
}
