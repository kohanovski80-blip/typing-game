export type Language = 'ru' | 'en'

export type WordCategory =
  | 'common'
  | 'programming'
  | 'medical'
  | 'car'
  | 'brand'

/** Режим игры: печатать слово или перевод */
export type GameMode =
  | 'type-ru'    // падают русские — печатаешь русские
  | 'type-en'    // падают английские — печатаешь английские
  | 'trans-ru'   // падают английские — печатаешь русский перевод
  | 'trans-en'   // падают русские — печатаешь английский перевод

export interface Word {
  text: string
  category: WordCategory
}

/** Пара «русское — английское» с точным соответствием */
export interface WordPair {
  ru: string
  en: string
  category: WordCategory
}

export interface Block {
  id: number
  word: string
  /** Ожидаемый ответ игрока (для режимов перевода) */
  answer: string
  y: number
  speed: number
  lane: number
  status: 'falling' | 'typed' | 'missed'
}

export type GameStatus = 'idle' | 'playing' | 'paused' | 'over'

export interface Achievement {
  id: string
  title: string
  description: string
  threshold: number
  icon: string
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond'
}

export interface GameStats {
  wordsTyped: number
  wordsMissed: number
  correctChars: number
  totalChars: number
  errors: number
  startedAt: number | null
  endedAt: number | null
}