import { createServerClient } from '@/lib/supabase-server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

/**
 * Resolves authenticated user session and tenant context.
 */
export async function getSession() {
  const supabase = await createServerClient()
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()

  if (error || !session) {
    return null
  }

  const user = await prisma.user.findUnique({
    where: { supabaseId: session.user.id },
    include: { tenant: { include: { subscription: true } } },
  })

  if (!user) {
    return null
  }

  return { ...user, supabaseSession: session }
}

/**
 * Enforces authenticated session in protected server contexts.
 */
export async function requireSession() {
  const session = await getSession()
  if (!session) {
    redirect('/login')
  }
  return session
}
