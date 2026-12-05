import type { Achievement } from '../types'

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'bronze-10',
    title: 'Бронза',
    description: 'Напечатай 10 слов',
    threshold: 10,
    icon: '🥉',
    tier: 'bronze',
  },
  {
    id: 'silver-100',
    title: 'Серебро',
    description: 'Напечатай 100 слов',
    threshold: 100,
    icon: '🥈',
    tier: 'silver',
  },
  {
    id: 'gold-1000',
    title: 'Золото',
    description: 'Напечатай 1000 слов',
    threshold: 1000,
    icon: '🥇',
    tier: 'gold',
  },
  {
    id: 'platinum-5000',
    title: 'Платина',
    description: 'Напечатай 5000 слов',
    threshold: 5000,
    icon: '💎',
    tier: 'platinum',
  },
  {
    id: 'diamond-10000',
    title: 'Алмаз',
    description: 'Напечатай 10 000 слов',
    threshold: 10000,
    icon: '👑',
    tier: 'diamond',
  },
]