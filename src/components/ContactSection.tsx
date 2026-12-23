import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Clock, CheckCircle2, X } from 'lucide-react'
import { formatRubles, type AttachedEstimate } from '../data/khvoyaData'

interface ContactSectionProps {
  attachedEstimate: AttachedEstimate | null
  onClearEstimate: () => void
}

interface FormErrors {
  name?: string
  phone?: string
  consent?: string
}

export function ContactSection({
  attachedEstimate,
  onClearEstimate,
}: ContactSectionProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [consent, setConsent] = useState(true)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: FormErrors = {}

    if (name.trim().length < 2) {
      nextErrors.name = 'Укажите ваше имя (минимум 2 символа).'
    }

    const digitsOnly = phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Введите корректный номер телефона (от 10 цифр).'
    }

    if (!consent) {
      nextErrors.consent = 'Необходимо согласие на обработку персональных данных.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    const randomCode = `KHV-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmittedCode(randomCode)
  }

  const handleReset = () => {
    setSubmittedCode(null)
    setName('')
    setPhone('')
    setComment('')
  }

  return (
    <section id="contact" className="bg-[#1C2B23] py-16 text-[#F7F5F0] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Showroom & direct contact */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A282]">
                07 / Консультация и шоурум
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-4xl lg:text-[42px]">
                Приезжайте в выставочный дом или получите детальную смету
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5CE] sm:text-base">
                Подготовим PDF-смету с планировкой, графиком платежей и оценкой доставки до вашего
                участка в течение рабочего дня.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-7 text-sm">
              <a
                href="tel:+74958421904"
                className="flex items-center gap-3 text-lg font-bold tabular-nums text-white transition-colors hover:text-[#C8A282]"
              >
                <Phone className="h-4 w-4 text-[#C8A282]" />
                +7 (495) 842-19-04
              </a>
              <a
                href="mailto:hello@khvoya-dom.ru"
                className="flex items-center gap-3 text-[#CBD5CE] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#C8A282]" />
                hello@khvoya-dom.ru
              </a>
              <div className="flex items-start gap-3 text-[#CBD5CE]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A282]" />
                <span>Шоурум и выставочный дом «ХВОЯ 72»: Новорижское шоссе, 24 км</span>
              </div>
              <div className="flex items-center gap-3 text-[#CBD5CE]">
                <Clock className="h-4 w-4 shrink-0 text-[#C8A282]" />
                <span>Ежедневно с 10:00 до 20:00 (по предварительной записи)</span>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Lead form card */}
          <div className="border border-[#DDD7CC] bg-[#FFFFFF] p-6 text-[#18211C] sm:p-8 lg:col-span-7">
            {submittedCode ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#264033]/10 text-[#264033]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-[#9E6E4B]">
                  Заявка № {submittedCode}
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#18211C]">
                  Спасибо, {name.trim()}!
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#525E57]">
                  Мы получили ваш запрос{attachedEstimate ? ` по проекту ${attachedEstimate.modelName} (${formatRubles(attachedEstimate.totalPrice)})` : ''}. Инженер-архитектор свяжется с вами по номеру{' '}
                  <strong className="whitespace-nowrap text-[#18211C]">{phone}</strong> в ближайший час.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex cursor-pointer items-center justify-center border border-[#18211C] px-6 py-3 text-sm font-semibold text-[#18211C] transition-colors hover:bg-[#EFECE5]"
                >
                  Отправить ещё один запрос
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold text-[#18211C] sm:text-3xl">
                  Оставить заявку на расчёт
                </h3>
                <p className="mt-1 text-xs text-[#758079]">
                  Без навязчивых звонков — отправим расчёт и план дома в удобный мессенджер.
                </p>

                {attachedEstimate && (
                  <div className="mt-5 flex items-start justify-between gap-3 border border-dashed border-[#264033] bg-[#264033]/5 p-3.5 text-xs">
                    <div>
                      <span className="font-bold uppercase tracking-wider text-[#264033]">
                        Подставлено из калькулятора:
                      </span>
                      <div className="mt-1 font-semibold text-[#18211C]">
                        {attachedEstimate.modelName} ({attachedEstimate.modelArea} м²) ·{' '}
                        {attachedEstimate.trimName} ·{' '}
                        <span className="tabular-nums">
                          {formatRubles(attachedEstimate.totalPrice)}
                        </span>
                      </div>
                      {attachedEstimate.addons.length > 0 && (
                        <div className="mt-0.5 text-[#525E57]">
                          Опции: {attachedEstimate.addons.join(', ')}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={onClearEstimate}
                      aria-label="Убрать прикреплённый расчёт"
                      className="cursor-pointer p-1 text-[#758079] hover:text-[#18211C]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold text-[#18211C]"
                    >
                      Ваше имя *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Например, Алексей"
                      className={`mt-1.5 w-full border px-3.5 py-3 text-sm text-[#18211C] placeholder:text-[#758079] focus:outline-none ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DDD7CC] focus:border-[#264033]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-semibold text-[#18211C]"
                    >
                      Телефон *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (999) 123-45-67"
                      className={`mt-1.5 w-full border px-3.5 py-3 text-sm tabular-nums text-[#18211C] placeholder:text-[#758079] focus:outline-none ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DDD7CC] focus:border-[#264033]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="lead-comment"
                    className="block text-xs font-semibold text-[#18211C]"
                  >
                    Комментарий или локация участка (необязательно)
                  </label>
                  <textarea
                    id="lead-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Например: участок в Истринском районе, хотим заехать к осени"
                    className="mt-1.5 w-full resize-none border border-[#DDD7CC] px-3.5 py-3 text-sm text-[#18211C] placeholder:text-[#758079] focus:border-[#264033] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#525E57]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#264033]"
                    />
                    <span>
                      Согласен с политикой обработки персональных данных и получением расчёта
                      проекта.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-red-700">{errors.consent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center bg-[#264033] px-6 py-4 text-sm font-bold text-[#F7F5F0] transition-colors hover:bg-[#1C3126]"
                >
                  Получить расчёт и планировку
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
