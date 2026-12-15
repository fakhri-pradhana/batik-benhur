import { clearCredentialCookie, createCredentialCookie, isSameOrigin, readCredentialSession } from './auth'

function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}

function matchesSecret(provided: string, expected: string) {
  const left = new TextEncoder().encode(provided)
  const right = new TextEncoder().encode(expected)
  if (left.length !== right.length) return false
  let diff = 0
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i]
  return diff === 0
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'GET') {
    const user = readCredentialSession(req)
    return user
      ? json({ user, authMode: 'credentials' }, 200, { 'Cache-Control': 'no-store' })
      : json({ error: 'Unauthorized' }, 401, { 'Cache-Control': 'no-store' })
  }

  if (req.method === 'DELETE') {
    if (!isSameOrigin(req)) return json({ error: 'Cross-origin request denied.' }, 403)
    return json({ ok: true }, 200, { 'Set-Cookie': clearCredentialCookie(req) })
  }

  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  if (!isSameOrigin(req)) return json({ error: 'Cross-origin request denied.' }, 403)

  const expectedEmail = process.env.CMS_LOGIN_EMAIL?.trim().toLowerCase()
  const expectedPassword = process.env.CMS_LOGIN_PASSWORD
  if (!expectedEmail || !expectedPassword || !process.env.CMS_SESSION_SECRET || process.env.CMS_SESSION_SECRET.length < 32) {
    return json({ error: 'Credential login belum dikonfigurasi di environment server.' }, 503)
  }

  let credentials: { email?: unknown; password?: unknown }
  try {
    credentials = await req.json() as typeof credentials
  } catch {
    return json({ error: 'Permintaan login tidak valid.' }, 400)
  }
  const email = typeof credentials.email === 'string' ? credentials.email.trim().toLowerCase() : ''
  const password = typeof credentials.password === 'string' ? credentials.password : ''
  if (!matchesSecret(email, expectedEmail) || !matchesSecret(password, expectedPassword)) {
    return json({ error: 'Email atau password salah.' }, 401)
  }

  return json(
    { user: { id: `credential:${expectedEmail}`, email: expectedEmail, roles: ['cms-admin', 'super-admin'] }, authMode: 'credentials' },
    200,
    { 'Set-Cookie': createCredentialCookie(req, expectedEmail), 'Cache-Control': 'no-store' },
  )
}
