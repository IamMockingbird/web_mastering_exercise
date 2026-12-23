import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const NAV_LINKS = [
  { href: '#projects', label: 'Проекты' },
  { href: '#technology', label: 'Технология' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#process', label: 'Этапы' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DDD7CC]'
          : 'bg-[#F7F5F0] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264033] rounded-sm"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#18211C] bg-[#18211C] text-[#F7F5F0] transition-colors group-hover:bg-[#264033] group-hover:border-[#264033]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3L4 19H20L12 3Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path d="M12 10V21" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-base font-bold tracking-[0.14em] text-[#18211C]">
              ХВОЯ
            </span>
            <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-[#758079]">
              модульные дома
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#525E57] transition-colors hover:text-[#18211C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right phone + CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+74958421904"
            className="flex items-center gap-2 text-sm font-semibold tabular-nums text-[#18211C] transition-colors hover:text-[#264033]"
          >
            <Phone className="h-3.5 w-3.5 text-[#758079]" />
            +7 (495) 842-19-04
          </a>
          <a
            href="#calculator"
            className="inline-flex items-center justify-center bg-[#264033] px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1C3126]"
          >
            Рассчитать смету
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD7CC] text-[#18211C] transition-colors hover:bg-[#EFECE5] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDD7CC] bg-[#F7F5F0] px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#DDD7CC]/60 py-2 text-base font-medium text-[#18211C]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href="tel:+74958421904"
              className="flex items-center gap-2 text-sm font-semibold tabular-nums text-[#18211C]"
            >
              <Phone className="h-4 w-4 text-[#758079]" />
              +7 (495) 842-19-04
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center bg-[#264033] px-5 py-3 text-sm font-semibold text-[#F7F5F0]"
            >
              Рассчитать смету
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
