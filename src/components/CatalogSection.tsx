import { useState } from 'react'
import { Maximize2, ArrowUpRight } from 'lucide-react'
import {
  HOUSE_MODELS,
  formatRubles,
  type HouseModel,
  type ModelCategory,
} from '../data/khvoyaData'

interface CatalogSectionProps {
  onOpenModal: (model: HouseModel) => void
  onSelectForCalculator: (modelId: HouseModel['id']) => void
}

const FILTERS: { id: ModelCategory; label: string }[] = [
  { id: 'all', label: 'Все (3)' },
  { id: 'couple', label: 'Для двоих' },
  { id: 'family', label: 'Семейный' },
  { id: 'residence', label: 'Резиденция' },
]

export function CatalogSection({
  onOpenModal,
  onSelectForCalculator,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ModelCategory>('all')

  const filteredModels =
    activeCategory === 'all'
      ? HOUSE_MODELS
      : HOUSE_MODELS.filter((m) => m.category === activeCategory)

  return (
    <section id="projects" className="border-b border-[#DDD7CC] bg-[#EFECE5]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
              02 / Линейка проектов
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl lg:text-[42px]">
              Типовые модульные дома
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Фильтр проектов по назначению"
          >
            {FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`cursor-pointer border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                    isActive
                      ? 'border-[#18211C] bg-[#18211C] text-[#F7F5F0]'
                      : 'border-[#DDD7CC] bg-[#FFFFFF] text-[#525E57] hover:border-[#18211C] hover:text-[#18211C]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Cards grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredModels.map((model) => (
            <article
              key={model.id}
              className={`group flex flex-col border bg-[#FFFFFF] transition-shadow hover:shadow-md ${
                model.badge ? 'border-[#264033]' : 'border-[#DDD7CC]'
              }`}
            >
              <div className="relative overflow-hidden bg-[#EFECE5]">
                <img
                  src={model.image}
                  alt={`Модульный дом ${model.name} площадью ${model.area} м²`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="bg-[#F7F5F0]/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#18211C]">
                    {model.categoryLabel}
                  </span>
                  {model.badge && (
                    <span className="bg-[#264033] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F7F5F0]">
                      {model.badge}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#18211C]">
                    {model.name}
                  </h3>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#525E57]">
                    {model.area} м²
                  </span>
                </div>

                <p className="mt-2 text-xs font-medium text-[#758079]">{model.shortSummary}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#525E57]">{model.description}</p>

                <div className="mt-5 border-t border-[#DDD7CC] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#758079]">Тёплый контур</span>
                    <span className="text-xl font-bold tabular-nums text-[#18211C]">
                      от {formatRubles(model.basePrice)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#758079]">
                    Производство: {model.productionDays} дней · Монтаж: {model.mountDays} дн.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal(model)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#18211C] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#18211C] transition-colors hover:bg-[#EFECE5]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Подробнее о планировке
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectForCalculator(model.id)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#264033] px-4 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1C3126]"
                  >
                    Выбрать в калькуляторе
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
