import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Reveal, Section } from './ui'
import { Portrait } from './Hero'
import { about, services, site, skillGroups } from '../data'
import { getImage } from '../lib/images'

const levelWidth = { regular: '92%', project: '68%', learning: '38%' }
const levelLabel = { regular: 'Use regularly', project: 'Used in projects', learning: 'Learning' }

const featured = ['Python', 'PyTorch', 'Deep Learning', 'OpenCV', 'JavaScript', 'React']

export function About() {
  const all = skillGroups.flatMap((g) => g.skills)
  const bars = featured.map((name) => all.find((s) => s.name === name)).filter(Boolean)
  const photo = getImage('gallery/aws-community-day-personal') || getImage('profile')

  return (
    <section id="about" className="relative z-10 scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.2fr_1fr] lg:px-16">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-muted">About</p>
          <h2 className="mt-3 text-balance text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
            I am an AI student &amp; developer
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-white/70 sm:text-base">
            {about.paragraphs.slice(0, 2).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <ul className="mt-10 flex flex-col gap-5" aria-label="Core skills">
            {bars.map((s, i) => (
              <li key={s.name}>
                <div className="flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
                  <span className="text-muted">{levelLabel[s.level]}</span>
                  <span className="text-white">{s.name}</span>
                </div>
                <div className="mt-2 h-1 w-full rounded-full bg-white/15">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: levelWidth[s.level] }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.08, ease: 'easeOut' }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted">
            Bars show how I use a tool, not a made-up percentage. Languages: {site.languages.join(' · ')}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-64 sm:w-80 md:w-full">
          <Portrait src={photo} position="object-[50%_30%]" />
        </Reveal>
      </div>
    </section>
  )
}

const tileColors = ['bg-sky', 'bg-pine', 'bg-rose', 'bg-peach', 'bg-mint', 'bg-lilac']
const tileText = ['text-ink', 'text-white', 'text-white', 'text-ink', 'text-ink', 'text-ink']

export function Services() {
  const [activeTile, setActiveTile] = useState(null)
  const tiles = [...services.slice(0, 5), { title: "Let's talk", text: 'Have a task in mind? Send me a message.', href: '#contact' }]

  return (
    <Section
      id="services"
      eyebrow="What I can help with"
      title="Hire me for"
      intro="Part-time, remote and tech-related. Hover or tap a tile to see what each one covers."
    >
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        {tiles.map((s, i) => {
          const Tag = s.href ? 'a' : 'div'
          const active = activeTile === i
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <Tag
                href={s.href}
                tabIndex={s.href ? undefined : 0}
                role={s.href ? undefined : 'button'}
                aria-expanded={s.href ? undefined : active}
                onClick={s.href ? undefined : () => setActiveTile(active ? null : i)}
                onKeyDown={s.href ? undefined : (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveTile(active ? null : i)
                  }
                }}
                className={`group relative flex aspect-[5/3] flex-col items-center justify-center overflow-hidden rounded-2xl p-4 text-center transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 ${tileColors[i]} ${tileText[i]}`}
              >
                <h3 className={`text-xs font-extrabold uppercase tracking-[0.15em] transition-transform duration-300 sm:text-sm ${
                  active
                    ? '-translate-y-3'
                    : '[@media(hover:hover)]:group-hover:-translate-y-3 [@media(hover:hover)]:group-focus-visible:-translate-y-3'
                }`}>
                  {s.title}
                </h3>
                <p className={`mt-1 text-pretty text-xs leading-relaxed transition-all duration-300 ${
                  active
                    ? 'max-h-24 opacity-100'
                    : 'max-h-0 opacity-0 [@media(hover:hover)]:group-hover:max-h-24 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:max-h-24 [@media(hover:hover)]:group-focus-visible:opacity-100'
                }`}>
                  {s.text}
                </p>
                {s.href && <ArrowRight className="mt-2 h-4 w-4" />}
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
