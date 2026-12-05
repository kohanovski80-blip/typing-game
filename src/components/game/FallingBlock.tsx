import { useEffect, useState } from 'react'
import type { Block } from '../../types'

interface Props {
  block: Block
  lanes: number
}

export function FallingBlock({ block, lanes }: Props) {
  const laneWidth = 100 / lanes
  const left = block.lane * laneWidth + laneWidth / 2

  // для анимации "out" — блок остаётся в DOM на 200мс
  const [leaving, setLeaving] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (block.status === 'typed') {
      setLeaving(true)
      const t = setTimeout(() => setVisible(false), 220)
      return () => clearTimeout(t)
    }
  }, [block.status])

  if (!visible) return null

  return (
    <div
      className={`absolute -translate-x-1/2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 shadow-lg font-mono text-base whitespace-nowrap select-none ${
        leaving ? 'animate-block-out border-success' : 'animate-block-in'
      }`}
      style={{ top: `${block.y}%`, left: `${left}%` }}
    >
      {block.word}
    </div>
  )
}