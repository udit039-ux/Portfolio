import { Brain, Code2, Film, PenTool, Palette, Table2, Terminal } from 'lucide-react'
import { Reveal, Section } from './ui'
import { about, services, site } from '../data'

const icons = {
  brain: Brain,
  terminal: Terminal,
  table: Table2,
  code: Code2,
  palette: Palette,
  film: Film,
  pen: PenTool,
}

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="Learning by building">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="pt-1 text-sm text-slate-400">
            <span className="font-mono text-accent">Languages:</span> {site.languages.join(' · ')}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-4">
          <div className="grid gap-3">
            {about.beyondCode.map((item) => {
              const Icon = icons[item.icon]
              return (
                <div key={item.title} className="card flex items-start gap-3 p-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent2" />
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-sm text-slate-400">{item.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="02 / What I can help with"
      title="Hire me for"
      intro="Part-time, remote, and tech-related. These are the kinds of tasks I can take on right now."
      className="bg-white/[0.015]"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="card card-hover h-full p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
