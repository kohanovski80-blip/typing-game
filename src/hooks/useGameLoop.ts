import { useEffect, useRef } from 'react'

/**
 * Универсальный игровой цикл на requestAnimationFrame.
 * Вызывает callback с дельтой времени в секундах.
 */
export function useGameLoop(callback: (deltaSec: number) => void, active: boolean) {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  const rafRef = useRef<number | null>(null)
  const lastRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) {
      lastRef.current = null
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      return
    }

    const tick = (now: number) => {
      if (lastRef.current === null) lastRef.current = now
      // защита от больших дельт (вкладка была в фоне)
      const delta = Math.min((now - lastRef.current) / 1000, 0.1)
      lastRef.current = now

      callbackRef.current(delta)
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      lastRef.current = null
    }
  }, [active])
}