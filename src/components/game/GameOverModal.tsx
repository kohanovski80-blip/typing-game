interface Props {
  wordsTyped: number
  wordsMissed: number
  score: number
  wpm: number
  accuracy: number
  bestCombo: number
  onRestart: () => void
  onHome: () => void
}

export function GameOverModal({
  wordsTyped,
  wordsMissed,
  score,
  wpm,
  accuracy,
  bestCombo,
  onRestart,
  onHome,
}: Props) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-surface dark:bg-surface-dark rounded-2xl p-6 shadow-2xl space-y-4 animate-modal-in border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-center">Игра окончена</h2>

        <div className="grid grid-cols-2 gap-3">
          <Stat label="Слов напечатано" value={wordsTyped} accent="text-accent" />
          <Stat label="Пропущено" value={wordsMissed} accent="text-danger" />
          <Stat label="Очки" value={score} accent="text-warning" />
          <Stat label="WPM" value={wpm} accent="text-success" />
          <Stat label="Точность" value={`${accuracy}%`} />
          <Stat label="Лучшее комбо" value={`🔥 ${bestCombo}`} />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={onRestart}
            className="flex-1 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-hover transition shadow-lg shadow-accent/20"
          >
            Ещё раз
          </button>
          <button
            onClick={onHome}
            className="flex-1 py-3 rounded-xl border border-gray-300 dark:border-gray-600 font-semibold hover:bg-bg dark:hover:bg-bg-dark transition"
          >
            На главную
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: number | string
  accent?: string
}) {
  return (
    <div className="p-3 rounded-xl bg-bg dark:bg-bg-dark text-center">
      <div className="text-xs opacity-70">{label}</div>
      <div className={`text-xl font-bold ${accent ?? ''}`}>{value}</div>
    </div>
  )
}