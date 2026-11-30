import { useEffect, useState } from 'react'

export function useCountdown(endTime: number | null): number {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (endTime === null) {
      return
    }

    setNow(Date.now())

    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [endTime])

  if (endTime === null) {
    return 0
  }

  return Math.max(0, Math.ceil((endTime - now) / 1000))
}
