/** Простые синтезированные звуки через Web Audio API — не нужны файлы */
let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  return ctx
}

function beep(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.05) {
  const c = getCtx()
  if (!c) return
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(volume, c.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration)
  osc.connect(gain)
  gain.connect(c.destination)
  osc.start()
  osc.stop(c.currentTime + duration)
}

export const sounds = {
  correct() {
    beep(880, 0.08, 'triangle', 0.06)
  },
  error() {
    beep(180, 0.15, 'sawtooth', 0.08)
  },
  miss() {
    beep(120, 0.25, 'square', 0.07)
  },
  achievement() {
    // короткая арпеджио
    beep(660, 0.12, 'sine', 0.07)
    setTimeout(() => beep(880, 0.12, 'sine', 0.07), 110)
    setTimeout(() => beep(1320, 0.18, 'sine', 0.07), 220)
  },
}