import { useEffect } from 'react'
import { ACHIEVEMENTS } from '../../data/achievements'

interface Props {
  achievementId: string
  onDismiss: (id: string) => void
}

export function AchievementToast({ achievementId, onDismiss }: Props) {
  const a = ACHIEVEMENTS.find((x) => x.id === achievementId)

  useEffect(() => {
    const t = setTimeout(() => onDismiss(achievementId), 4000)
    return () => clearTimeout(t)
  }, [achievementId, onDismiss])

  if (!a) return null

  return (
    <div className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl bg-accent text-white shadow-2xl ring-1 ring-white/20 flex items-center gap-3 animate-slide-in">
      <span className="text-2xl">{a.icon}</span>
      <div>
        <div className="font-bold">{a.title}</div>
        <div className="text-xs opacity-90">{a.description}</div>
      </div>
    </div>
  )
}