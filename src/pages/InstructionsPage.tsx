import { Link } from 'react-router-dom'

export function InstructionsPage() {
  return (
    <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Как играть</h1>
          <Link to="/" className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-sm">
            ← На главную
          </Link>
        </div>

        <div className="space-y-4 p-6 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
          <p>Сверху падают блоки со словами. Напечатай слово в поле ввода и нажми <b>Enter</b>, пока блок не пересёк красную линию.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>❤️ У тебя 3 жизни. Каждый пропущенный блок — минус жизнь.</li>
            <li>🏆 За каждое слово начисляются очки (длина слова × 10).</li>
            <li>🏅 Общий счётчик слов копит достижения: 10 → бронза, 100 → серебро, 1000 → золото, 5000 → платина, 10 000 → алмаз.</li>
            <li>⌨️ <b>Esc</b> — пауза.</li>
            <li>💡 В настройках можно менять скорость, частоту появления и запрещать Backspace.</li>
            <li>🌍 Языки: русский и английский. Категории: обычные, программирование, медицина, сленг, автомобили, марки.</li>
            <li>📈 Слова постепенно удлиняются — сначала короткие, потом длинные.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}