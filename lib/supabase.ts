// [UNIFIED] origin: hawklab + crm
import { createBrowserClient, createServerClient as createSSRServerClient } from '@supabase/ssr'

/**
 * Creates a browser Supabase client for client components.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

export const createSupabaseBrowserClient = createClient
export const getSupabaseClient = createClient

export function createSupabaseAdminClient() {
  return createSSRServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        get() {
          return undefined
        },
        set() {},
        remove() {},
      },
    }
  )
}

