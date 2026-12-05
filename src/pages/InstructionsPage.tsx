import { Link } from 'react-router-dom'

export function InstructionsPage() {
  return (
    <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-4 sm:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Как играть</h1>
          <Link
            to="/"
            className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-sm shrink-0"
          >
            ← На главную
          </Link>
        </div>

        <div className="space-y-4 p-4 sm:p-6 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
          <p>
            Сверху падают блоки со словами. Напечатай ответ в поле ввода и нажми{' '}
            <b>Enter</b>, пока блок не пересёк красную линию.
          </p>

          <div>
            <h2 className="font-semibold mb-1">🎮 Режимы игры</h2>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><b>🇷🇺 Печатать русский</b> — падают русские слова, печатаешь их же.</li>
              <li><b>🇬🇧 Печатать English</b> — падают английские слова, печатаешь их же.</li>
              <li><b>🇬🇧→🇷🇺 Перевод на русский</b> — падают английские слова, печатаешь <b>русский перевод</b>.</li>
              <li><b>🇷🇺→🇬🇧 Перевод на English</b> — падают русские слова, печатаешь <b>английский перевод</b>.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-1">📚 Категории</h2>
            <p className="text-sm">
              Обычные слова, Программирование, Медицина, Автомобили, Марки — или «Все слова» сразу.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-1">❤️ Жизни и скорость</h2>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>У тебя <b>10 жизней</b>. Каждый пропущенный блок — минус одна.</li>
              <li>Скорость стартует с <b>0.3x</b> и растёт <b>ступенчато каждые 2 минуты</b> (+0.2x), пока не упрётся в потолок.</li>
              <li>Блоки распределяются по колонкам и не перекрывают друг друга.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-1">🔥 Комбо и очки</h2>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Очки за слово = <b>длина ответа × 10</b>.</li>
              <li>Серия без ошибок даёт множитель: <b>5 слов → ×2</b>, 10 → ×3, 20 → ×4, 40 → ×5.</li>
              <li>Напечатал слово быстрее <b>2 секунд</b> с появления — бонус <b>×1.5</b> к очкам.</li>
              <li>Ошибка или пропуск — <b>комбо сбрасывается</b>, а за ошибку ещё и <b>−5 очков</b>.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-1">🏅 Достижения</h2>
            <p className="text-sm">
              Общий счётчик слов копит награды: <b>10 → 🥉 бронза</b>, 100 → 🥈 серебро, 1000 → 🥇 золото,
              5000 → 💎 платина, 10 000 → 👑 алмаз. Прогресс сохраняется в аккаунте.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-1">🏆 Лидерборд</h2>
            <p className="text-sm">
              Две вкладки: <b>по словам</b> (общий счётчик) и <b>по WPM</b> (лучший забег). Своя строка подсвечивается.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-1">⌨️ Управление и настройки</h2>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><b>Enter</b> — отправить ответ.</li>
              <li><b>Esc</b> — пауза.</li>
              <li>Кнопка <b>← Выйти</b> слева вверху — на главную в любой момент.</li>
              <li>В настройках: звуки, частота появления, запрет Backspace (за попытку удалить — ошибка), сброс прогресса.</li>
              <li>Темы: светлая / тёмная / системная.</li>
            </ul>
          </div>

          <p className="text-sm opacity-70">
            Регистр и <b>ё/е</b> не важны: «Яблоко», «яблоко», «ещё» и «еще» принимаются одинаково.
          </p>
        </div>
      </div>
    </div>
  )
}