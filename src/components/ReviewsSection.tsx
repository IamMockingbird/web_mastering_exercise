import { Star, MapPin } from 'lucide-react'
import { REVIEWS } from '../data/khvoyaData'

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-[#DDD7CC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E4B]">
              05 / Отзывы владельцев
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[#18211C] sm:text-4xl lg:text-[42px]">
              Дома, в которых уже живут круглый год
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 border border-[#DDD7CC] bg-[#FFFFFF] px-4 py-2.5 text-sm">
            <Star className="h-4 w-4 fill-[#9E6E4B] text-[#9E6E4B]" />
            <span className="font-bold tabular-nums text-[#18211C]">4.9 / 5</span>
            <span className="text-[#758079]">· 38 сданных домов</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.author}
              className="flex flex-col justify-between border border-[#DDD7CC] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="whitespace-nowrap border border-[#DDD7CC] bg-[#EFECE5] px-2.5 py-1 text-xs font-semibold text-[#18211C]">
                    {review.model}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[#758079]">
                    <MapPin className="h-3.5 w-3.5 text-[#9E6E4B]" />
                    {review.location}
                  </span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#525E57]">
                  «{review.quote}»
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#DDD7CC] pt-4">
                <div className="text-sm font-bold text-[#18211C]">{review.author}</div>
                <div className="mt-0.5 text-xs text-[#758079]">{review.meta}</div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
