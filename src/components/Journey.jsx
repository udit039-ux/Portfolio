import { Reveal, Section } from './ui'
import { education, experience, gpaScaleNote } from '../data'

const kindStyle = {
  event: 'bg-accent2',
  volunteer: 'bg-accent',
  community: 'bg-accent',
  work: 'bg-amber-400',
}

function Dot({ className = 'bg-accent' }) {
  return <span className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-ink ${className}`} />
}

export default function Journey() {
  return (
    <Section id="journey" eyebrow="05 / Journey" title="Education & experience">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Education */}
        <div>
          <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-slate-400">Education</h3>
          <ol className="relative space-y-8 border-l border-white/10 pl-6">
            {education.map((e) => (
              <Reveal key={e.school}>
                <li className="relative">
                  <Dot className={e.current ? 'bg-accent' : 'bg-slate-500'} />
                  <p className="text-xs text-slate-400">{e.period}</p>
                  <p className="mt-1 font-semibold text-white">{e.degree}</p>
                  <p className="text-sm text-slate-300">{e.school}</p>
                  {e.note && <p className="mt-1 text-sm text-slate-400">{e.note}</p>}
                  {e.gpa && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.gpa.map((g) => (
                        <span key={g.label} className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
                          {g.label}: {g.value}
                        </span>
                      ))}
                      <span className="self-center text-xs text-slate-500">{gpaScaleNote}</span>
                    </div>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Experience */}
        <div>
          <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-slate-400">
            Experience, community &amp; events
          </h3>
          <ol className="relative space-y-8 border-l border-white/10 pl-6">
            {experience.map((x) => (
              <Reveal key={x.role + x.org}>
                <li className="relative">
                  <Dot className={kindStyle[x.kind]} />
                  {x.period && <p className="text-xs text-slate-400">{x.period}</p>}
                  <p className="mt-1 font-semibold text-white">{x.role}</p>
                  <p className="text-sm text-slate-300">{x.org}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{x.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
