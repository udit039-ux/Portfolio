import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUp, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './ui'
import { site } from '../data'

export const sections = [
  ['top', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['skills', 'Skills'],
  ['projects', 'Portfolio'],
  ['journey', 'Journey'],
  ['certificates', 'Awards'],
  ['contact', 'Contact'],
]

export function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const els = sections.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export function SocialRail() {
  const links = [
    { href: site.github, label: 'GitHub', Icon: GithubIcon },
    { href: site.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: `mailto:${site.email}`, label: 'Email', Icon: Mail },
  ]
  return (
    <ul className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-5 lg:flex xl:left-8" aria-label="Social links">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={label}
            className="grid h-6 w-6 place-items-center rounded-full bg-accent text-ink transition-transform hover:scale-110"
          >
            <Icon className="h-3 w-3" />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function SectionCounter({ active }) {
  const index = Math.max(0, sections.findIndex(([id]) => id === active))
  const num = String(index + 1).padStart(2, '0')
  return (
    <div className="pointer-events-none fixed bottom-6 left-5 z-30 hidden lg:block xl:left-8" aria-hidden="true">
      <div className="relative h-16 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={num}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="block text-6xl font-black leading-none tracking-tight text-accent"
          >
            {num}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 block h-1 w-20 bg-accent" />
    </div>
  )
}

export function ScrollCue({ active }) {
  const last = active === 'contact'
  return (
    <a
      href={last ? '#top' : `#${sections[Math.min(sections.findIndex(([id]) => id === active) + 1, sections.length - 1)][0]}`}
      className="fixed bottom-8 right-5 z-30 hidden flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-accent/80 transition-colors hover:text-accent lg:flex xl:right-8"
    >
      {last && <ArrowUp className="h-4 w-4" />}
      <span className="vertical-text">{last ? 'Go to top' : 'Scroll down'}</span>
      {!last && <ArrowDown className="h-4 w-4" />}
    </a>
  )
}

/* Small playful strokes and rings scattered behind everything, like the reference */
const bits = [
  { t: 'stroke', c: 'var(--color-mint)', x: '8%', y: '14%', r: -35 },
  { t: 'ring', c: 'var(--color-peach)', x: '42%', y: '9%' },
  { t: 'dot', c: 'var(--color-rose)', x: '57%', y: '22%' },
  { t: 'stroke', c: 'var(--color-lilac)', x: '86%', y: '12%', r: -30 },
  { t: 'squig', c: 'var(--color-rose)', x: '92%', y: '38%', r: -15 },
  { t: 'stroke', c: 'var(--color-peach)', x: '90%', y: '62%', r: -30 },
  { t: 'ring', c: 'var(--color-sky)', x: '94%', y: '82%' },
  { t: 'squig', c: 'var(--color-lilac)', x: '3%', y: '48%', r: -10 },
  { t: 'stroke', c: 'var(--color-mint)', x: '24%', y: '86%', r: -35 },
  { t: 'squig', c: 'var(--color-pine)', x: '60%', y: '90%', r: -12 },
  { t: 'dot', c: 'var(--color-mint)', x: '76%', y: '78%' },
  { t: 'ring', c: 'var(--color-peach)', x: '38%', y: '70%' },
]

function Bit({ t, c }) {
  if (t === 'dot') return <span className="block h-2.5 w-2.5 rounded-full" style={{ background: c }} />
  if (t === 'ring') return <span className="block h-4 w-3 rounded-full border-2" style={{ borderColor: c }} />
  if (t === 'stroke') return <span className="block h-3 w-9 rounded-full" style={{ background: c }} />
  return (
    <svg width="44" height="20" viewBox="0 0 44 20" fill="none" aria-hidden="true">
      <path d="M3 15c6-1 8-10 16-10s5 9 12 9 7-8 10-10" stroke={c} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-70" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          className="drift absolute"
          style={{ left: b.x, top: b.y, '--r': `${b.r ?? 0}deg`, animationDelay: `${i * -0.8}s` }}
        >
          <Bit t={b.t} c={b.c} />
        </span>
      ))}
    </div>
  )
}

export function Logo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  )
}
