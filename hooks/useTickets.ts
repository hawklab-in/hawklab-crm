'use client'

import { useState } from 'react'

/**
 * Stub hook – ticket list state will be backed by server-fetched
 * data passed as props from a Server Component.
 * This hook handles client-side filter/sort state only.
 */
export function useTickets() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<string | null>(null)

  return { search, setSearch, status, setStatus }
}
