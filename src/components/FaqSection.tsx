import { useState } from 'react'
import { Plus, Minus, ArrowDown } from 'lucide-react'
import { FAQ_ITEMS } from '../data/khvoyaData'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-[#DDD7CC] bg-[#EFECE5]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
              06 / Вопросы и ответы
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl">
              Всё, что важно знать до старта
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525E57]">
              Отвечаем на главные вопросы о фундаменте, ипотеке, доставке модулей и зимней
              эксплуатации.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 border border-[#18211C] px-5 py-2.5 text-sm font-semibold text-[#18211C] transition-colors hover:bg-[#18211C] hover:text-[#F7F5F0]"
            >
              Задать свой вопрос
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`
              return (
                <div
                  key={item.question}
                  className={`border bg-[#FFFFFF] transition-colors ${
                    isOpen ? 'border-[#18211C]' : 'border-[#DDD7CC]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-sm font-bold text-[#18211C] sm:text-base">
                        {item.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#DDD7CC] text-[#18211C]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-[#DDD7CC]/80 px-5 pb-5 pt-4 text-sm leading-relaxed text-[#525E57] sm:px-6"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
