import { supabase } from './supabase'

export interface GameResultInput {
  wpm: number
  score: number
  accuracy: number
  wordsTyped: number
  wordsMissed: number
  language: string
  category: string
}

export async function saveGameResult(input: GameResultInput) {
  const { data: { session } } = await supabase.auth.getSession()
  const userId = session?.user?.id
  if (!userId) return  // гость — не пишем

  const { error } = await supabase.from('game_results').insert({
    user_id: userId,
    wpm: input.wpm,
    score: input.score,
    accuracy: input.accuracy,
    words_typed: input.wordsTyped,
    words_missed: input.wordsMissed,
    language: input.language,
    category: input.category,
  })
  if (error) console.error('saveGameResult error:', error)
}