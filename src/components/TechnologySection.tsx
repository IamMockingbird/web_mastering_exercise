import { ShieldCheck, Snowflake, Trees, FileCheck2 } from 'lucide-react'
import { ADVANTAGES } from '../data/khvoyaData'

const ICONS = [ShieldCheck, Snowflake, Trees, FileCheck2]

export function TechnologySection() {
  return (
    <section id="technology" className="border-b border-[#DDD7CC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Intro + Interior photo */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
                01 / Инженерия и подход
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl lg:text-[42px]">
                Заводское качество вместо непредсказуемой стройки
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#525E57]">
                Каждый дом «ХВОЯ» собирается на стапелях в сухом отапливаемом цеху: камерная сушка
                древесины, перекрёстное утепление 250 мм и скрытая разводка всех коммуникаций ещё до
                выезда на ваш участок.
              </p>
            </div>

            <figure className="overflow-hidden border border-[#DDD7CC] bg-[#FFFFFF]">
              <img
                src="./images/interior-wood.jpg"
                alt="Интерьер модульного дома ХВОЯ: отделка берёзовой фанерой, дровяная печь и панорамный вид на хвойный лес"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="border-t border-[#DDD7CC] px-4 py-2.5 text-xs text-[#758079]">
                Чистовая отделка натуральным деревом и безрамное панорамное остекление
              </figcaption>
            </figure>
          </div>

          {/* Right column: 2x2 Engineering advantages grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {ADVANTAGES.map((item, idx) => {
              const Icon = ICONS[idx]
              return (
                <article
                  key={item.index}
                  className="flex flex-col justify-between border border-[#DDD7CC] bg-[#FFFFFF] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#758079]">
                      {item.index}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-[#DDD7CC] bg-[#F7F5F0] text-[#264033]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="mt-10">
                    <span className="inline-block border border-[#DDD7CC] bg-[#EFECE5] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#264033]">
                      {item.metric}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#18211C]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525E57]">
                      {item.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
