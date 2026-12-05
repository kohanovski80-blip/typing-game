import { useEffect, useRef } from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  disabled?: boolean
  allowBackspace?: boolean
  onBackspaceAttempt?: () => void
}

export function InputBar({
  value,
  onChange,
  onSubmit,
  disabled,
  allowBackspace = true,
  onBackspaceAttempt,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!disabled) inputRef.current?.focus()
  }, [disabled])

  return (
    <div className="w-full max-w-2xl mx-auto px-3 sm:px-6 pb-4 sm:pb-6">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            onSubmit()
            return
          }
          if (!allowBackspace && (e.key === 'Backspace' || e.key === 'Delete')) {
            e.preventDefault()
            onBackspaceAttempt?.()
          }
        }}
        disabled={disabled}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Печатай слово и нажми Enter..."
        className="w-full px-3 sm:px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-surface dark:bg-surface-dark font-mono text-base sm:text-xl outline-none focus:border-accent transition-colors disabled:opacity-50"
      />
    </div>
  )
}