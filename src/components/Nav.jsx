import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Chrome'
import { site } from '../data'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Portfolio'],
  ['journey', 'Journey'],
  ['certificates', 'Awards'],
  ['contact', 'Contact'],
]

export default function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${scrolled || open ? 'bg-ink/90 backdrop-blur-md' : 'bg-transparent'}`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-16" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.15em] text-white">
          <Logo />
          {site.name}
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                  active === id ? 'text-muted' : 'text-white hover:text-muted'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="p-2 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <ul className="px-5 pb-6 pt-2 md:hidden">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
