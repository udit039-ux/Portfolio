import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import NeuralBg from './NeuralBg'
import { GithubIcon, LinkedinIcon } from './ui'
import { badges, certificates, education, hero, projects, site } from '../data'
import { getImage, getResume } from '../lib/images'

export default function Hero() {
  const photo = getImage('profile')
  const resume = getResume()
  const stats = [
    { value: projects.length, label: 'AI / ML projects' },
    { value: certificates.length + badges.length, label: 'Certificates & badges' },
    { value: education[0].gpa.map((g) => g.value).join(' / '), label: 'Semester GPA (1 / 2)' },
    { value: '2025–29', label: 'B.Tech AI, KU' },
  ]

  return (
    <section id="top" className="relative overflow-hidden pt-14">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-[34rem] sm:h-[40rem]">
        <NeuralBg />
      </div>
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {site.status}
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 font-mono text-sm text-slate-400"
          >
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-1 text-5xl font-bold tracking-tight text-white sm:text-6xl"
          >
            {site.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-3 bg-gradient-to-r from-accent to-accent2 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl"
          >
            {hero.headline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              View projects <ArrowRight className="h-4 w-4" />
            </a>
            {resume && (
              <a
                href={resume}
                download="Udit_Adhikari_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                <Download className="h-4 w-4" /> Resume (PDF)
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              <Mail className="h-4 w-4" /> Hire me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-400"
          >
            <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4" /> Email
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {site.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mx-auto w-56 sm:w-72"
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent/60 to-accent2/60 opacity-60 blur-xl" />
          {photo ? (
            <img
              src={photo}
              alt={`Portrait of ${site.name}`}
              className="relative aspect-[3/4] w-full rounded-3xl border border-white/15 object-cover"
            />
          ) : (
            <div className="relative grid aspect-[3/4] w-full place-items-center rounded-3xl border border-white/15 bg-panel">
              <span className="bg-gradient-to-br from-accent to-accent2 bg-clip-text font-mono text-7xl font-bold text-transparent">
                UA
              </span>
              {import.meta.env.DEV && (
                <span className="absolute bottom-3 px-3 text-center font-mono text-[10px] text-slate-500">
                  add src/assets/images/profile.jpg
                </span>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Stat strip */}
      <div className="relative mx-auto max-w-6xl px-5 pb-4 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink/90 px-5 py-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-xl font-semibold text-white sm:text-2xl">{s.value}</dd>
              <p className="mt-0.5 text-xs text-slate-400">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
