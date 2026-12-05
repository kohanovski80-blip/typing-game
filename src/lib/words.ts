import type { GameMode, WordCategory, WordPair } from '../types'
import { WORD_PAIRS } from '../data/words-pairs'

/** Что падает и что надо печатать — зависит от режима */
export interface RoundWord {
  /** Текст на блоке */
  display: string
  /** Что должен напечатать игрок */
  answer: string
}

/**
 * Собирает пул слов на раунд (без повторов), перемешанный.
 * Возвращает массив пар "display/answer", из которого берём по одному.
 */
export function buildRoundPool(
  mode: GameMode,
  category: WordCategory | 'all'
): RoundWord[] {
  const filtered = category === 'all' ? WORD_PAIRS : WORD_PAIRS.filter((p) => p.category === category)
  const base = filtered.length > 0 ? filtered : WORD_PAIRS

  const mapped: RoundWord[] = base.map((p) => {
    if (mode === 'type-ru') return { display: p.ru, answer: p.ru }
    if (mode === 'type-en') return { display: p.en, answer: p.en }
    if (mode === 'trans-ru') return { display: p.en, answer: p.ru } // падает en — пиши ru
    // trans-en
    return { display: p.ru, answer: p.en }
  })

  // убираем дубли по display (например, разные ru с одним en)
  const seen = new Set<string>()
  const unique: RoundWord[] = []
  for (const w of mapped) {
    const key = w.display.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      unique.push(w)
    }
  }

  // перемешиваем
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[unique[i], unique[j]] = [unique[j], unique[i]]
  }

  return unique
}