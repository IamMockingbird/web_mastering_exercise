import { Check, ArrowRight } from 'lucide-react'
import {
  HOUSE_MODELS,
  TRIM_LEVELS,
  ADDON_OPTIONS,
  formatRubles,
  getTrimDelta,
  type HouseModel,
  type TrimId,
  type AttachedEstimate,
} from '../data/khvoyaData'

interface CalculatorSectionProps {
  selectedModelId: HouseModel['id']
  onModelChange: (id: HouseModel['id']) => void
  selectedTrimId: TrimId
  onTrimChange: (id: TrimId) => void
  selectedAddons: string[]
  onToggleAddon: (id: string) => void
  onAttachEstimate: (estimate: AttachedEstimate) => void
}

export function CalculatorSection({
  selectedModelId,
  onModelChange,
  selectedTrimId,
  onTrimChange,
  selectedAddons,
  onToggleAddon,
  onAttachEstimate,
}: CalculatorSectionProps) {
  const activeModel =
    HOUSE_MODELS.find((m) => m.id === selectedModelId) ?? HOUSE_MODELS[1]
  const activeTrim =
    TRIM_LEVELS.find((t) => t.id === selectedTrimId) ?? TRIM_LEVELS[1]

  const trimDelta = getTrimDelta(activeModel, activeTrim.id)
  const chosenAddonObjects = ADDON_OPTIONS.filter((opt) =>
    selectedAddons.includes(opt.id),
  )
  const addonsTotal = chosenAddonObjects.reduce((sum, opt) => sum + opt.price, 0)
  const totalPrice = activeModel.basePrice + trimDelta + addonsTotal
  const totalProductionDays = activeModel.productionDays + activeTrim.extraDays

  const handleLockEstimate = () => {
    onAttachEstimate({
      modelName: activeModel.name,
      modelArea: activeModel.area,
      trimName: activeTrim.name,
      addons: chosenAddonObjects.map((a) => a.name),
      totalPrice,
      productionDays: totalProductionDays,
      mountDays: activeModel.mountDays,
    })
  }

  return (
    <section id="calculator" className="border-b border-[#DDD7CC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
            03 / Интерактивный конфигуратор
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl lg:text-[42px]">
            Соберите комплектацию и узнайте точную смету
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 cols: Step-by-step configurator controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Model selection */}
            <fieldset>
              <legend className="text-sm font-bold text-[#18211C]">
                1. Выберите модель дома
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {HOUSE_MODELS.map((model) => {
                  const selected = model.id === activeModel.id
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => onModelChange(model.id)}
                      aria-pressed={selected}
                      className={`cursor-pointer border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#264033] bg-[#264033]/5 ring-1 ring-[#264033]'
                          : 'border-[#DDD7CC] bg-[#FFFFFF] hover:border-[#18211C]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#18211C]">{model.name}</span>
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#264033] bg-[#264033]'
                              : 'border-[#758079]'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-xs text-[#758079]">
                        {model.area} м² · {model.bedrooms} спальн.
                      </div>
                      <div className="mt-2 text-xs font-semibold tabular-nums text-[#525E57]">
                        от {formatRubles(model.basePrice)}
                      </div>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Step 2: Trim level */}
            <fieldset>
              <legend className="text-sm font-bold text-[#18211C]">
                2. Уровень комплектации
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TRIM_LEVELS.map((trim) => {
                  const selected = trim.id === activeTrim.id
                  const delta = getTrimDelta(activeModel, trim.id)
                  return (
                    <button
                      key={trim.id}
                      type="button"
                      onClick={() => onTrimChange(trim.id)}
                      aria-pressed={selected}
                      className={`flex cursor-pointer flex-col justify-between border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#264033] bg-[#264033]/5 ring-1 ring-[#264033]'
                          : 'border-[#DDD7CC] bg-[#FFFFFF] hover:border-[#18211C]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#18211C]">{trim.name}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? 'border-[#264033] bg-[#264033]'
                                : 'border-[#758079]'
                            }`}
                          >
                            {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#525E57]">
                          {trim.description}
                        </p>
                      </div>
                      <div className="mt-3 font-mono text-xs font-semibold tabular-nums text-[#264033]">
                        {delta === 0 ? 'В базе' : `+ ${formatRubles(delta)}`}
                      </div>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Step 3: Optional add-ons */}
            <fieldset>
              <legend className="text-sm font-bold text-[#18211C]">
                3. Дополнительные опции
              </legend>
              <div className="mt-3 space-y-2.5">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id)
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 border p-4 transition-colors ${
                        checked
                          ? 'border-[#264033] bg-[#FFFFFF]'
                          : 'border-[#DDD7CC] bg-[#FFFFFF] hover:border-[#758079]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleAddon(addon.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                            checked
                              ? 'border-[#264033] bg-[#264033] text-white'
                              : 'border-[#758079] bg-[#F7F5F0]'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                        </span>
                        <div>
                          <span className="block text-sm font-semibold text-[#18211C]">
                            {addon.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#758079]">
                            {addon.description}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-[#18211C]">
                        + {formatRubles(addon.price)}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </div>

          {/* Right 5 cols: Sticky summary estimate card */}
          <aside className="border border-[#18211C] bg-[#1C2B23] p-6 text-[#F7F5F0] sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8A282]">
              Ваша конфигурация
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#FFFFFF]">
              {activeModel.name} · {activeTrim.name}
            </h3>

            <dl className="mt-6 space-y-2.5 border-y border-white/15 py-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#CBD5CE]">
                  Модель ({activeModel.area} м²)
                </dt>
                <dd className="font-mono tabular-nums text-white">
                  {formatRubles(activeModel.basePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#CBD5CE]">Комплектация «{activeTrim.name}»</dt>
                <dd className="font-mono tabular-nums text-white">
                  {trimDelta === 0 ? 'В базе' : `+ ${formatRubles(trimDelta)}`}
                </dd>
              </div>
              {chosenAddonObjects.map((addon) => (
                <div key={addon.id} className="flex items-center justify-between gap-4">
                  <dt className="text-[#CBD5CE]">{addon.name}</dt>
                  <dd className="shrink-0 font-mono tabular-nums text-white">
                    + {formatRubles(addon.price)}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <span className="block text-xs uppercase tracking-[0.12em] text-[#A5B5AA]">
                Итоговая стоимость
              </span>
              <div className="mt-1 font-display text-4xl font-semibold tabular-nums text-white sm:text-[44px]">
                {formatRubles(totalPrice)}
              </div>
              <p className="mt-2 text-xs text-[#CBD5CE]">
                Срок производства: <strong className="text-white">{totalProductionDays} дней</strong>{' '}
                · Монтаж на участке: <strong className="text-white">{activeModel.mountDays} дн.</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={handleLockEstimate}
              className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#F7F5F0] px-6 py-4 text-sm font-bold text-[#18211C] transition-colors hover:bg-[#EFECE5]"
            >
              Зафиксировать расчёт
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-xs text-[#A5B5AA]">
              Параметры и сумма автоматически подставятся в заявку ниже
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
