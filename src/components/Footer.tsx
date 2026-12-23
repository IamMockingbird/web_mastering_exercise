import { ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#DDD7CC] bg-[#F7F5F0] pt-14 pb-10 text-sm text-[#525E57]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-[#18211C] text-[#F7F5F0]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L4 19H20L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path d="M12 10V21" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </span>
              <span className="text-base font-bold tracking-[0.14em] text-[#18211C]">ХВОЯ</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#758079]">
              Архитектурные модульные дома для круглогодичной жизни среди природы. Производство в
              Карелии и Московской области.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#18211C]">Разделы</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#projects" className="hover:text-[#18211C]">
                  Типовые проекты
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-[#18211C]">
                  Технология и подход
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#18211C]">
                  Калькулятор сметы
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#18211C]">
                  Этапы работы
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#18211C]">
                  Частые вопросы
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacts */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#18211C]">Контакты</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="tel:+74958421904" className="font-semibold tabular-nums text-[#18211C]">
                  +7 (495) 842-19-04
                </a>
              </li>
              <li>
                <a href="mailto:hello@khvoya-dom.ru" className="hover:text-[#18211C]">
                  hello@khvoya-dom.ru
                </a>
              </li>
              <li className="text-[#758079]">Новорижское шоссе, 24 км · Ежедневно 10:00–20:00</li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#18211C]">Документы</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#758079]">
              <li>ООО «Студия Хвоя» · ИНН 7734109821</li>
              <li>Политика обработки персональных данных</li>
              <li>Учебный проект по веб-мастерингу</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#DDD7CC] pt-6 text-xs text-[#758079] sm:flex-row">
          <span>© 2026 Студия модульных домов «ХВОЯ». Все права защищены.</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#DDD7CC] bg-[#FFFFFF] px-3.5 py-2 font-semibold text-[#18211C] transition-colors hover:border-[#18211C]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Наверх
          </button>
        </div>
      </div>
    </footer>
  )
}
