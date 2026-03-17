import { NextRequest, NextResponse } from 'next/server'

const rateLimit = new Map<string, { count: number; resetAt: number }>()

const RATE_LIMITS = {
  '/api/': { requests: 100, windowMs: 60 * 1000 },
  '/api/email/inbound': { requests: 10, windowMs: 60 * 1000 },
  '/login': { requests: 5, windowMs: 15 * 60 * 1000 },
  '/signup': { requests: 3, windowMs: 60 * 60 * 1000 },
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const rule = Object.entries(RATE_LIMITS).find(([path]) => pathname.startsWith(path))

  if (rule) {
    const [, { requests, windowMs }] = rule
    const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown'
    const key = `${ip}:${pathname}`
    const now = Date.now()

    const entry = rateLimit.get(key)
    if (!entry || entry.resetAt < now) {
      rateLimit.set(key, { count: 1, resetAt: now + windowMs })
    } else {
      entry.count += 1
      if (entry.count > requests) {
        return NextResponse.json(
          { error: 'Too many requests', code: 'RATE_LIMITED' },
          {
            status: 429,
            headers: {
              'Retry-After': String(Math.ceil((entry.resetAt - now) / 1000)),
              'X-RateLimit-Limit': String(requests),
              'X-RateLimit-Reset': String(entry.resetAt),
            },
          }
        )
      }
    }
  }

  const session = req.cookies.get('sb-auth-token')
  const isProtected =
    pathname.startsWith('/dashboard') || pathname.startsWith('/tickets') || pathname.startsWith('/clients')

  if (isProtected && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
