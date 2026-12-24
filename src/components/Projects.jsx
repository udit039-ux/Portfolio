import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Calendar, ExternalLink, Layers, X } from 'lucide-react'
import { GithubIcon, ImageSlot, Reveal, Section, Tag } from './ui'
import { moreRepos, projects } from '../data'
import { getImage, hasImage } from '../lib/images'

function Cover({ project }) {
  const src = getImage(project.cover)
  if (src) {
    return <img src={src} alt={`${project.title} screenshot`} loading="lazy" className="aspect-video w-full object-cover" />
  }
  // No screenshot yet: a clean generated header instead of an empty box
  return (
    <div className="relative grid aspect-[21/8] w-full place-items-center overflow-hidden bg-gradient-to-br from-accent/15 via-panel to-accent2/15">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <span className="relative px-4 text-center font-mono text-sm text-slate-300">{project.category}</span>
      {import.meta.env.DEV && (
        <span className="absolute bottom-2 font-mono text-[10px] text-slate-600">add src/assets/images/{project.cover}.png</span>
      )}
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  const dragStartY = useRef(null)
  const [dragY, setDragY] = useState(0)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const showMedia = project.media.some((m) => hasImage(m.name)) || import.meta.env.DEV

  return createPortal(
    (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: dragY, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative h-[100dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/10 bg-panel sm:h-[92vh] sm:max-h-[92vh] sm:rounded-3xl"
      >
        <div className="sticky top-0 z-20 flex h-14 items-center justify-end bg-panel/95 px-3 backdrop-blur-md">
          <motion.button
            type="button"
            onPointerDown={(event) => {
              dragStartY.current = event.clientY
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              if (dragStartY.current === null) return
              setDragY(Math.max(0, event.clientY - dragStartY.current))
            }}
            onPointerUp={(event) => {
              if (dragStartY.current === null) return
              const distance = Math.max(0, event.clientY - dragStartY.current)
              dragStartY.current = null
              if (distance > 100) onClose()
              else setDragY(0)
            }}
            onPointerCancel={() => {
              dragStartY.current = null
              setDragY(0)
            }}
            aria-label="Pull down to close"
            className="absolute left-1/2 top-0 z-0 h-10 w-24 -translate-x-1/2 cursor-grab touch-none active:cursor-grabbing"
          >
            <span className="mx-auto mt-2 block h-1.5 w-12 rounded-full bg-white/30" />
          </motion.button>
          <button
            onClick={onClose}
            aria-label="Close"
            className="relative z-30 rounded-full bg-black/70 p-2.5 text-white shadow-lg backdrop-blur hover:bg-black/90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <Cover project={project} />

        <div className="space-y-8 p-6 sm:p-8">
          <header>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{project.category}</p>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
            <p className="mt-3 text-slate-300">{project.hook}</p>
            {project.event && (
              <p className="mt-4 flex items-start gap-2 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2 text-sm text-accent">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0" /> {project.event}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-slate-200"
              >
                <GithubIcon className="h-4 w-4" /> View on GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-ink hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" /> Live demo
                </a>
              )}
            </div>
          </header>

          <Block title="The problem">
            <p>{project.problem}</p>
          </Block>

          {project.role && (
            <Block title="What I built">
              <p>{project.role}</p>
            </Block>
          )}

          <Block title="What it does">
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="How it fits together">
            <p className="flex items-start gap-2 rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-xs leading-relaxed text-slate-300 sm:text-sm">
              <Layers className="mt-0.5 h-4 w-4 shrink-0 text-accent2" /> {project.architecture}
            </p>
          </Block>

          {project.results && (
            <Block title="Results">
              <p>{project.results}</p>
            </Block>
          )}

          {showMedia && (
            <Block title="Screens & diagrams">
              <div className="grid gap-3 sm:grid-cols-2">
                {project.media.map((m) => (
                  <ImageSlot key={m.name} name={m.name} label={m.label} />
                ))}
              </div>
            </Block>
          )}

          {project.limits && (
            <Block title="Honest limitations">
              <p className="text-slate-400">{project.limits}</p>
            </Block>
          )}

          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {project.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
    ),
    document.body,
  )
}

function Block({ title, children }) {
  return (
    <section>
      <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">{title}</h4>
      <div className="leading-relaxed text-slate-300">{children}</div>
    </section>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section
      id="projects"
      eyebrow="04 / Projects"
      title="Things I've built"
      intro="Open any project for the problem, how it works and its honest limitations. Everything here is in a public repo."
      className="bg-white/[0.015]"
    >
      <Reveal>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                filter === c
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="card card-hover group flex flex-col overflow-hidden"
            >
              <button type="button" onClick={() => setOpen(p)} className="flex h-full flex-col text-left">
                <Cover project={p} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{p.category}</p>
                  <h3 className="mt-1.5 flex items-center justify-between gap-3 text-lg font-semibold text-white">
                    {p.title}
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition-colors group-hover:text-accent" />
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.hook}</p>
                  {p.event && <p className="mt-3 text-xs text-accent2">{p.event.split(' · ').slice(0, 2).join(' · ')}</p>}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 5).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                    {p.tags.length > 5 && <Tag>+{p.tags.length - 5}</Tag>}
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {moreRepos.length > 0 && filter === 'All' && (
        <Reveal className="mt-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">More on GitHub</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {moreRepos.map((r) => (
              <a
                key={r.repo}
                href={r.repo}
                target="_blank"
                rel="noreferrer"
                className="card card-hover flex items-center justify-between gap-4 p-4"
              >
                <div>
                  <p className="font-medium text-white">{r.title}</p>
                  <p className="text-sm text-slate-400">{r.text}</p>
                </div>
                <GithubIcon className="h-5 w-5 shrink-0 text-slate-500" />
              </a>
            ))}
          </div>
        </Reveal>
      )}

      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  )
}
