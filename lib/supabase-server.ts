import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
// ✅ FIXED: Use lib/config.ts instead of raw process.env access
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/lib/config'

// Server client factory (for server components and API routes)
// This file is SERVER ONLY — do not import in client components
export async function createSupabaseServerClient() {
  const cookieStore = await cookies()
  return createServerClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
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
