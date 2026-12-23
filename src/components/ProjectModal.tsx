import { useEffect } from 'react'
import { X, Check, ArrowUpRight, Ruler, Calendar, Home } from 'lucide-react'
import { formatRubles, type HouseModel } from '../data/khvoyaData'

interface ProjectModalProps {
  model: HouseModel | null
  onClose: () => void
  onSelectForCalculator: (modelId: HouseModel['id']) => void
}

export function ProjectModal({
  model,
  onClose,
  onSelectForCalculator,
}: ProjectModalProps) {
  useEffect(() => {
    if (!model) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [model, onClose])

  if (!model) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18211C]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#DDD7CC] bg-[#F7F5F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DDD7CC] bg-[#F7F5F0]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
              Спецификация и планировка
            </p>
            <h3
              id="modal-project-title"
              className="font-display text-2xl font-semibold text-[#18211C] sm:text-3xl"
            >
              {model.name} — {model.area} м²
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DDD7CC] bg-[#FFFFFF] text-[#18211C] transition-colors hover:bg-[#EFECE5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <img
            src={model.image}
            alt={`Проект ${model.name}`}
            className="aspect-[16/9] w-full border border-[#DDD7CC] object-cover"
          />

          {/* Quick metrics */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 border border-[#DDD7CC] bg-[#FFFFFF] p-3.5">
              <Ruler className="h-4 w-4 shrink-0 text-[#9E6E4B]" />
              <div>
                <div className="text-[11px] text-[#758079]">Габариты</div>
                <div className="text-xs font-semibold text-[#18211C]">{model.dimensions}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-[#DDD7CC] bg-[#FFFFFF] p-3.5">
              <Home className="h-4 w-4 shrink-0 text-[#9E6E4B]" />
              <div>
                <div className="text-[11px] text-[#758079]">Планировка</div>
                <div className="text-xs font-semibold text-[#18211C]">
                  {model.bedrooms} спальн. · {model.bathrooms} с/у · терраса {model.terraceArea} м²
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-[#DDD7CC] bg-[#FFFFFF] p-3.5">
              <Calendar className="h-4 w-4 shrink-0 text-[#9E6E4B]" />
              <div>
                <div className="text-[11px] text-[#758079]">Сроки</div>
                <div className="text-xs font-semibold text-[#18211C]">
                  {model.productionDays} дн. цех / {model.mountDays} дн. монтаж
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#525E57]">{model.description}</p>

          {/* Rooms & Specs 2 cols */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#DDD7CC] bg-[#FFFFFF] p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#18211C]">
                Экспликация помещений
              </h4>
              <ul className="mt-3 divide-y divide-[#DDD7CC]/70 text-sm">
                {model.rooms.map((room) => (
                  <li key={room.name} className="flex items-center justify-between py-2">
                    <span className="text-[#525E57]">{room.name}</span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#18211C]">
                      {room.area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#DDD7CC] bg-[#FFFFFF] p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#18211C]">
                Конструктив и инженерия
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#525E57]">
                {model.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#264033]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal footer */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#DDD7CC] pt-5 sm:flex-row sm:items-center">
            <div>
              <span className="block text-xs text-[#758079]">Стоимость «Тёплый контур»</span>
              <span className="text-2xl font-bold tabular-nums text-[#18211C]">
                от {formatRubles(model.basePrice)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose()
                onSelectForCalculator(model.id)
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#264033] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1C3126] sm:w-auto"
            >
              Рассчитать в калькуляторе
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
