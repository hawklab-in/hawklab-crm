import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// Server client factory (for server components and API routes)
// This file is SERVER ONLY — do not import in client components
export async function createSupabaseServerClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Intentionally ignored in read-only Server Components
          }
        },
      },
    }
  )
}
