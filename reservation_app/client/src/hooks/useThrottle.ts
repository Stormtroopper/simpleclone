import { useCallback, useRef } from 'react'

// returns a gate that lets one action through per interval
export const useThrottle = (intervalMs = 1000) => {
  const lastRun = useRef(-Infinity)

  return useCallback(
    (action: () => void) => {
      const now = performance.now()
      if (now - lastRun.current < intervalMs) return
      lastRun.current = now
      action()
    },
    [intervalMs],
  )
}