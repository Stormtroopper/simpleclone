import { useEffect, useState } from 'react'

// the value, once it has stopped changing for delayMs
export const useDebounce = <T>(value: T, delayMs = 300) => {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])

  return debounced
}