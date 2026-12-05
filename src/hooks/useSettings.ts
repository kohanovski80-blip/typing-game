import { useCallback, useEffect, useState } from 'react'

export interface Settings {
  backspaceAllowed: boolean
  spawnRate: number
  soundEnabled: boolean
}

const STORAGE_KEY = 'typing-game-settings'

const DEFAULTS: Settings = {
  backspaceAllowed: true,
  spawnRate: 1,
  soundEnabled: true,
}

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULTS
    const parsed = JSON.parse(raw)
    // игнорируем старое поле baseSpeed, если осталось
    return {
      backspaceAllowed: parsed.backspaceAllowed ?? DEFAULTS.backspaceAllowed,
      spawnRate: parsed.spawnRate ?? DEFAULTS.spawnRate,
      soundEnabled: parsed.soundEnabled ?? DEFAULTS.soundEnabled,
    }
  } catch {
    return DEFAULTS
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => load())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings])

  const update = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((s) => ({ ...s, [key]: value }))
  }, [])

  const reset = useCallback(() => setSettings(DEFAULTS), [])

  return { settings, update, reset }
}