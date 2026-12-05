import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { useGameLoop } from '../hooks/useGameLoop'
import { useSettings } from '../hooks/useSettings'
import { useAchievements } from '../hooks/useAchievements'
import { FallingBlock } from '../components/game/FallingBlock'
import { InputBar } from '../components/game/InputBar'
import { AchievementToast } from '../components/game/AchievementToast'
import { GameOverModal } from '../components/game/GameOverModal'
import type { Block, GameMode, WordCategory } from '../types'
import { buildRoundPool, type RoundWord } from '../lib/words'
import { sounds } from '../lib/sounds'
import { saveGameResult } from '../lib/saveResult'

let nextId = 1

const MAX_LIVES = 10
const DEATH_LINE = 90
const LANES_DESKTOP = 6
const LANES_MOBILE = 3
const MIN_LANE_GAP = 16

const SPEED_BASE = 0.3
const SPEED_STEP = 0.2
const SPEED_STEP_INTERVAL = 120
const SPEED_MAX = 3.0

const SPAWN_BASE = 1.4
const SPAWN_MIN = 0.45
const SPAWN_DECAY = 0.012
const MAX_BLOCKS = 7

function comboMultiplier(combo: number): number {
  if (combo >= 40) return 5
  if (combo >= 20) return 4
  if (combo >= 10) return 3
  if (combo >= 5) return 2
  return 1
}

function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/ё/g, 'е')
}

function GamePage() {
  const navigate = useNavigate()
  const { setTheme } = useTheme()
  const { settings } = useSettings()
  const { totalWords, newlyUnlocked, addWords, dismissNotification, flush } = useAchievements()

  const [blocks, setBlocks] = useState<Block[]>([])
  const [running, setRunning] = useState(false)
  const [input, setInput] = useState('')
  const [lives, setLives] = useState(MAX_LIVES)
  const [score, setScore] = useState(0)
  const [wordsTyped, setWordsTyped] = useState(0)
  const [wordsMissed, setWordsMissed] = useState(0)
  const [errors, setErrors] = useState(0)
  const [totalChars, setTotalChars] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [gameOver, setGameOver] = useState(false)
  const [finalStats, setFinalStats] = useState({ wpm: 0, accuracy: 100 })
  const [shake, setShake] = useState(false)

  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)

  const [mode, setMode] = useState<GameMode>('type-ru')
  const [category, setCategory] = useState<WordCategory | 'all'>('all')

  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  const LANES = isMobile ? LANES_MOBILE : LANES_DESKTOP

  const spawnTimeRef = useRef<Map<number, number>>(new Map())
  const spawnTimerRef = useRef(0)
  const poolRef = useRef<RoundWord[]>([])
  const poolIndexRef = useRef(0)

  const playSound = useCallback(
    (name: keyof typeof sounds) => {
      if (settings.soundEnabled) sounds[name]()
    },
    [settings.soundEnabled]
  )

  const finishGame = useCallback(() => {
    setRunning(false)
    setGameOver(true)

    const durationSec = startedAt ? (Date.now() - startedAt) / 1000 : 0
    const finalWpm = durationSec > 0 ? Math.round((wordsTyped / durationSec) * 60) : 0
    const finalAccuracy =
      totalChars > 0 ? Math.max(0, Math.round(((totalChars - errors) / totalChars) * 100)) : 100

    setFinalStats({ wpm: finalWpm, accuracy: finalAccuracy })

    saveGameResult({
      wpm: finalWpm,
      score,
      accuracy: finalAccuracy,
      wordsTyped,
      wordsMissed,
      language: mode,
      category,
    })

    flush()
  }, [startedAt, wordsTyped, totalChars, errors, score, wordsMissed, mode, category, flush])

  const takeNextFromPool = useCallback((): RoundWord => {
    if (poolIndexRef.current >= poolRef.current.length) {
      poolRef.current = buildRoundPool(mode, category)
      poolIndexRef.current = 0
    }
    return poolRef.current[poolIndexRef.current++]
  }, [mode, category])

  useGameLoop(
    (delta) => {
      const elapsedSec = startedAt ? (Date.now() - startedAt) / 1000 : 0
      const speedMultiplier = Math.min(
        SPEED_MAX,
        SPEED_BASE + Math.floor(elapsedSec / SPEED_STEP_INTERVAL) * SPEED_STEP
      )
      const spawnInterval =
        Math.max(SPAWN_MIN, SPAWN_BASE - elapsedSec * SPAWN_DECAY) / settings.spawnRate

      setBlocks((prev) => {
        const moved: Block[] = []
        let missedNow = 0

        for (const b of prev) {
          if (b.status !== 'falling') {
            moved.push(b)
            continue
          }
          const ny = b.y + b.speed * speedMultiplier * delta
          if (ny >= DEATH_LINE) {
            missedNow++
            spawnTimeRef.current.delete(b.id)
          } else {
            moved.push({ ...b, y: ny })
          }
        }

        if (missedNow > 0) {
          setWordsMissed((m) => m + missedNow)
          setCombo(0)
          playSound('miss')
          setShake(true)
          setTimeout(() => setShake(false), 260)
          setLives((l) => {
            const next = l - 1
            if (next <= 0) {
              queueMicrotask(finishGame)
              return 0
            }
            return next
          })
        }

        spawnTimerRef.current += delta
        if (spawnTimerRef.current >= spawnInterval && moved.length < MAX_BLOCKS) {
          spawnTimerRef.current = 0

          const busyLanes = new Set(
            moved.filter((b) => b.y < MIN_LANE_GAP).map((b) => b.lane)
          )
          const freeLanes: number[] = []
          for (let i = 0; i < LANES; i++) if (!busyLanes.has(i)) freeLanes.push(i)

          if (freeLanes.length > 0) {
            const lane = freeLanes[Math.floor(Math.random() * freeLanes.length)]
            const id = nextId++
            spawnTimeRef.current.set(id, Date.now())
            const rw = takeNextFromPool()
            moved.push({
              id,
              word: rw.display,
              answer: rw.answer,
              y: 0,
              speed: 10 * (0.9 + Math.random() * 0.2),
              lane,
              status: 'falling',
            })
          }
        }

        return moved
      })
    },
    running
  )

  const handleSubmit = useCallback(() => {
    const typed = input.trim()
    if (!typed) return

    setTotalChars((c) => c + typed.length)

    const norm = normalize(typed)
    const candidates = blocks.filter(
      (b) => b.status === 'falling' && normalize(b.answer) === norm
    )
    if (candidates.length === 0) {
      setErrors((e) => e + 1)
      setCombo(0)
      setScore((s) => Math.max(0, s - 5))
      playSound('error')
      setInput('')
      return
    }

    const target = candidates.reduce((a, b) => (a.y > b.y ? a : b))

    setBlocks((prev) =>
      prev.map((b) => (b.id === target.id ? { ...b, status: 'typed' as const } : b))
    )
    setTimeout(() => {
      setBlocks((prev) => prev.filter((b) => b.id !== target.id))
    }, 250)

    const newCombo = combo + 1
    const mult = comboMultiplier(combo)

    const spawnedAt = spawnTimeRef.current.get(target.id) ?? Date.now()
    const reactionSec = (Date.now() - spawnedAt) / 1000
    const speedBonus = reactionSec < 2 ? 1.5 : 1
    spawnTimeRef.current.delete(target.id)

    const gained = Math.round(target.answer.length * 10 * mult * speedBonus)
    setScore((s) => s + gained)
    setWordsTyped((w) => w + 1)

    setCombo(newCombo)
    setBestCombo((b) => Math.max(b, newCombo))

    addWords(1)
    playSound('correct')
    setInput('')
  }, [blocks, input, addWords, playSound, combo])

  const handleBackspaceAttempt = useCallback(() => {
    setErrors((e) => e + 1)
    setCombo(0)
    setScore((s) => Math.max(0, s - 5))
    playSound('error')
  }, [playSound])

  const startGame = () => {
    setBlocks([])
    setInput('')
    setLives(MAX_LIVES)
    setScore(0)
    setWordsTyped(0)
    setWordsMissed(0)
    setErrors(0)
    setTotalChars(0)
    setCombo(0)
    setBestCombo(0)
    spawnTimerRef.current = 0
    spawnTimeRef.current.clear()
    poolRef.current = buildRoundPool(mode, category)
    poolIndexRef.current = 0
    setGameOver(false)
    setFinalStats({ wpm: 0, accuracy: 100 })
    setStartedAt(Date.now())
    setRunning(true)
  }

  const exitGame = () => {
    setRunning(false)
    setGameOver(false)
    flush()
    navigate('/')
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && running) setRunning(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [running])

  useEffect(() => {
    if (newlyUnlocked.length > 0) playSound('achievement')
  }, [newlyUnlocked, playSound])

  const elapsedSec = startedAt && running ? (Date.now() - startedAt) / 1000 : 0
  const wpm = elapsedSec > 0 ? Math.round((wordsTyped / elapsedSec) * 60) : 0
  const accuracy =
    totalChars > 0 ? Math.max(0, Math.round(((totalChars - errors) / totalChars) * 100)) : 100

  const level = running ? Math.floor(elapsedSec / 30) + 1 : 1
  const mult = comboMultiplier(combo)

  const modeHint =
    mode === 'trans-ru'
      ? 'Пиши РУССКИЙ перевод'
      : mode === 'trans-en'
      ? 'Пиши ENGLISH перевод'
      : mode === 'type-en'
      ? 'Пиши на ENGLISH'
      : 'Пиши на РУССКОМ'

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text dark:bg-bg-dark dark:text-text-dark">
      <header className="flex flex-wrap items-center justify-between gap-2 p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-surface dark:bg-surface-dark">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={exitGame}
            className="px-2 sm:px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-xs sm:text-sm hover:bg-bg dark:hover:bg-bg-dark transition"
            title="Выйти на главную"
          >
            ← Выйти
          </button>
          <h1 className="text-sm sm:text-xl font-bold hidden sm:block">Typing Game</h1>
          <span className="px-1.5 sm:px-2 py-0.5 rounded bg-bg dark:bg-bg-dark text-[10px] sm:text-xs opacity-80">
            Ур. {level}
          </span>
          <span className="hidden sm:inline px-2 py-0.5 rounded bg-accent/10 text-accent text-xs">
            {modeHint}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 text-[11px] sm:text-sm">
          <span>❤️ {lives}</span>
          <span>🏆 {score}</span>
          <span>⏱ {wpm}</span>
          <span className="hidden sm:inline">📝 {wordsTyped}</span>
          <span className="hidden sm:inline">🎯 {accuracy}%</span>
          {mult > 1 && (
            <span className="px-1.5 sm:px-2 py-0.5 rounded bg-accent text-white font-semibold">
              🔥 x{mult}
            </span>
          )}
          <span className="hidden sm:inline" title="Всего слов">🏅 {totalWords}</span>
          <button
            onClick={() => setTheme('light')}
            className="px-1.5 sm:px-2 py-1 rounded border border-gray-300 dark:border-gray-600"
          >
            ☀️
          </button>
          <button
            onClick={() => setTheme('dark')}
            className="px-1.5 sm:px-2 py-1 rounded border border-gray-300 dark:border-gray-600"
          >
            🌙
          </button>
          <button
            onClick={running ? () => setRunning(false) : startGame}
            className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-accent text-white font-semibold hover:bg-accent-hover transition"
          >
            {running ? 'Пауза' : gameOver ? 'Заново' : 'Старт'}
          </button>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-2 sm:p-6">
        <div
          className={`relative w-full max-w-3xl h-[60vh] sm:h-[70vh] bg-surface dark:bg-surface-dark game-field-bg rounded-xl sm:rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden ${
            shake ? 'animate-shake' : ''
          }`}
        >
          <div className="absolute inset-0 flex pointer-events-none">
            {Array.from({ length: LANES }).map((_, i) => (
              <div
                key={i}
                className="flex-1 border-r border-dashed border-gray-200/40 dark:border-gray-700/40 last:border-r-0"
              />
            ))}
          </div>

          {!running && !gameOver && (
            <div className="absolute top-2 sm:top-4 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-1.5 sm:gap-2 z-10 w-[90%] sm:w-auto">
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as GameMode)}
                className="px-2 sm:px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-surface dark:bg-surface-dark text-xs sm:text-sm"
              >
                <option value="type-ru">🇷🇺 Печатать русский</option>
                <option value="type-en">🇬🇧 Печатать English</option>
                <option value="trans-ru">🇬🇧→🇷🇺 Перевод на русский</option>
                <option value="trans-en">🇷🇺→🇬🇧 Перевод на English</option>
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as WordCategory | 'all')}
                className="px-2 sm:px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-surface dark:bg-surface-dark text-xs sm:text-sm"
              >
                <option value="all">Все слова</option>
                <option value="common">Обычные</option>
                <option value="programming">Программирование</option>
                <option value="medical">Медицина</option>
                <option value="car">Автомобили</option>
                <option value="brand">Марки</option>
              </select>
            </div>
          )}

          <div
            className="absolute left-0 right-0 h-0.5 bg-danger/70"
            style={{ top: `${DEATH_LINE}%` }}
          />

          {blocks.map((b) => (
            <FallingBlock key={b.id} block={b} lanes={LANES} />
          ))}

          {!running && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center text-lg sm:text-2xl opacity-60 pointer-events-none">
              Нажми «Старт»
            </div>
          )}

          {gameOver && (
            <GameOverModal
              wordsTyped={wordsTyped}
              wordsMissed={wordsMissed}
              score={score}
              wpm={finalStats.wpm}
              accuracy={finalStats.accuracy}
              bestCombo={bestCombo}
              onRestart={startGame}
              onHome={exitGame}
            />
          )}
        </div>
      </div>

      <InputBar
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        disabled={!running}
        allowBackspace={settings.backspaceAllowed}
        onBackspaceAttempt={handleBackspaceAttempt}
      />

      {newlyUnlocked.map((id) => (
        <AchievementToast key={id} achievementId={id} onDismiss={dismissNotification} />
      ))}
    </div>
  )
}

export default GamePage