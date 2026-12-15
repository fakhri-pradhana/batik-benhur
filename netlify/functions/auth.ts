import { createHmac, timingSafeEqual } from 'node:crypto'
import { getUser } from '@netlify/identity'

const COOKIE_NAME = 'cms_credential_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8

type CredentialSession = { email: string; exp: number }
type CmsUser = { id: string; email?: string; roles?: string[] }

function sessionSecret() {
  const secret = process.env.CMS_SESSION_SECRET
  if (!secret || secret.length < 32) throw new Error('CMS_SESSION_SECRET must contain at least 32 characters.')
  return secret
}

function signature(payload: string) {
  return createHmac('sha256', sessionSecret()).update(payload).digest('base64url')
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

function cookieValue(req: Request) {
  const cookies = req.headers.get('cookie')?.split(';') ?? []
  const entry = cookies.map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE_NAME}=`))
  return entry?.slice(COOKIE_NAME.length + 1)
}

export function readCredentialSession(req: Request): CmsUser | null {
  try {
    const token = cookieValue(req)
    if (!token) return null
    const [payload, suppliedSignature] = token.split('.')
    if (!payload || !suppliedSignature || !safeEqual(signature(payload), suppliedSignature)) return null
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString()) as CredentialSession
    if (!session.email || session.exp <= Date.now()) return null
    return { id: `credential:${session.email}`, email: session.email, roles: ['cms-admin', 'super-admin'] }
  } catch {
    return null
  }
}

export function createCredentialCookie(req: Request, email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + SESSION_TTL_SECONDS * 1000 })).toString('base64url')
  const token = `${payload}.${signature(payload)}`
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secure}`
}

export function clearCredentialCookie(req: Request) {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`
}

export function isSameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  return !origin || origin === new URL(req.url).origin
}

export async function cmsAuthorization(req: Request, required: 'cms' | 'super' = 'cms') {
  let user: CmsUser | null = null
  try {
    user = await getUser() as CmsUser | null
  } catch {
    user = null
  }
  user ??= readCredentialSession(req)
  const roles = user?.roles ?? []
  const allowed = required === 'super'
    ? roles.includes('super-admin')
    : roles.includes('super-admin') || roles.includes('cms-admin')
  if (!user) return { user: null, response: new Response('Unauthorized', { status: 401 }) }
  if (!allowed) return { user, response: new Response('Forbidden', { status: 403 }) }
  return { user, response: null }
}
