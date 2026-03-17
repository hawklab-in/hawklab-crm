import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

type Session = Awaited<ReturnType<typeof getSession>>
type Handler = (req: NextRequest, ctx: { session: Session }) => Promise<NextResponse>

/**
 * Wraps API handlers with authentication and optional role authorization.
 */
export function withAuth(handler: Handler, allowedRoles?: string[]) {
  return async (req: NextRequest) => {
    try {
      const session = await getSession()

      if (!session) {
        return NextResponse.json({ error: 'Unauthorised', code: 'UNAUTHORISED' }, { status: 401 })
      }

      if (allowedRoles && !allowedRoles.includes(session.role)) {
        return NextResponse.json({ error: 'Forbidden', code: 'FORBIDDEN' }, { status: 403 })
      }

      return await handler(req, { session })
    } catch (error) {
      console.error('[API Error]', error)
      return NextResponse.json(
        { error: 'Internal server error', code: 'INTERNAL_ERROR' },
        { status: 500 }
      )
    }
  }
}
