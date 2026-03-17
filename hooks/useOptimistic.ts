'use client'

import { useOptimistic as useReactOptimistic, useTransition } from 'react'

/**
 * Wraps React's useOptimistic with a typed updater for common list mutations.
 */
export function useOptimisticList<T extends { id: string }>(initial: T[]) {
  const [isPending, startTransition] = useTransition()
  const [optimistic, addOptimistic] = useReactOptimistic(
    initial,
    (state: T[], action: { type: 'update'; id: string; patch: Partial<T> } | { type: 'remove'; id: string }) => {
      if (action.type === 'update') {
        return state.map((item) =>
          item.id === action.id ? { ...item, ...action.patch } : item
        )
      }
      return state.filter((item) => item.id !== action.id)
    }
  )

  return { optimistic, addOptimistic, isPending, startTransition }
}
