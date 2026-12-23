import { ArrowRight, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="border-b border-[#DDD7CC] pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy + CTA + Key Metrics */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 border border-[#DDD7CC] bg-[#EFECE5] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#525E57]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#264033]" />
              Собственное производство · Карелия и Подмосковье
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.01em] text-[#18211C] sm:text-5xl lg:text-[58px]">
              Архитектурные модульные дома для жизни среди леса
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525E57] sm:text-lg">
              Производим тёплые дома на заводе за 45 дней и монтируем на вашем участке за 3 дня без
              строительного шума и мусора. Круглогодичное проживание при морозах до −35 °C.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 bg-[#264033] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1C3126]"
              >
                Подобрать проект
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center justify-center border border-[#18211C] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#18211C] transition-colors hover:bg-[#18211C] hover:text-[#F7F5F0]"
              >
                Рассчитать смету
              </a>
            </div>

            {/* 3 key facts matching wireframe Section 02 */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#DDD7CC] pt-7">
              <div>
                <dt className="font-display text-3xl font-semibold tabular-nums text-[#18211C] sm:text-4xl">
                  45 дней
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#758079] sm:text-sm">
                  сборка в цеху
                </dd>
              </div>
              <div>
                <dt className="font-display text-3xl font-semibold tabular-nums text-[#18211C] sm:text-4xl">
                  3 дня
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#758079] sm:text-sm">
                  монтаж на участке
                </dd>
              </div>
              <div>
                <dt className="font-display text-3xl font-semibold tabular-nums text-[#18211C] sm:text-4xl">
                  25 лет
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#758079] sm:text-sm">
                  гарантия на каркас
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Editorial architectural photo */}
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden border border-[#DDD7CC] bg-[#EFECE5]">
              <img
                src="./images/hero-cabin.jpg"
                alt="Модульный деревянный дом ХВОЯ с панорамными окнами в сосновом лесу"
                className="aspect-[16/11] w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD7CC] bg-[#FFFFFF] px-4 py-3 text-xs text-[#525E57]">
                <span className="flex items-center gap-1.5 font-semibold text-[#18211C]">
                  <MapPin className="h-3.5 w-3.5 text-[#9E6E4B]" />
                  Реализованный проект: ХВОЯ 72 · Истра
                </span>
                <span className="tabular-nums text-[#758079]">72 м² + терраса 22 м²</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
