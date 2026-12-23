import { PROCESS_STEPS } from '../data/khvoyaData'

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-[#DDD7CC] bg-[#EFECE5]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
            04 / Этапы работы
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl lg:text-[42px]">
            От первой консультации до заезда за 2 месяца
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between border border-[#DDD7CC] bg-[#FFFFFF] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DDD7CC] pb-4">
                  <span className="font-display text-4xl font-semibold text-[#18211C]">
                    {step.number}
                  </span>
                  <span className="border border-[#DDD7CC] bg-[#F7F5F0] px-2.5 py-1 font-mono text-xs font-semibold text-[#264033]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#18211C]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525E57]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
