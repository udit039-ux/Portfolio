import { useState } from 'react'
import { Reveal, Section } from './ui'
import { skillGroups, skillLevels } from '../data'

export default function Skills() {
  const [active, setActive] = useState('all')
  const groups = active === 'all' ? skillGroups : skillGroups.filter((g) => g.id === active)

  return (
    <Section
      id="skills"
      eyebrow="03 / Skills"
      title="Tools I work with"
      intro="Grouped honestly by how I use each one, with no made-up percentage bars."
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter skills" className="flex flex-wrap gap-2">
            {[{ id: 'all', label: 'All' }, ...skillGroups].map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={active === g.id}
                onClick={() => setActive(g.id)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  active === g.id
                    ? 'border-accent bg-accent/15 text-accent'
                    : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
            {Object.values(skillLevels).map((l) => (
              <li key={l.label} className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${l.dot}`} />
                {l.label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.id} className="card p-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">{g.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  title={skillLevels[s.level].label}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200"
                >
                  <span className={`h-2 w-2 rounded-full ${skillLevels[s.level].dot}`} />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
