import { useEffect, useState } from 'react'

/**
 * Delays state updates by the given number of milliseconds.
 * Useful for preventing excessive API calls on user input.
 */
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])

  return debounced
}
