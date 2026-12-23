import { useId } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { hero, site } from '../data'
import { getImage, getResume } from '../lib/images'

const BLOB_PATH =
  'M0.56,0.03 C0.8,0.02 0.98,0.22 0.98,0.5 C0.98,0.76 0.82,0.97 0.57,0.98 C0.32,0.99 0.07,0.88 0.03,0.66 C-0.01,0.46 0.1,0.31 0.24,0.17 C0.33,0.08 0.44,0.04 0.56,0.03 Z'

export function Portrait({ src, className = '', position = 'object-[50%_35%]' }) {
  const clipId = `blob-${useId().replace(/:/g, '')}`

  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <svg
        viewBox="0 0 1 1"
        className="absolute inset-0 h-full w-full translate-x-[6%] translate-y-[4%] rotate-[8deg] text-white/[0.08]"
        aria-hidden="true"
      >
        <path d={BLOB_PATH} fill="currentColor" />
      </svg>

      <div className="absolute inset-0 bg-[#7d7d7d]" style={{ clipPath: `url(#${clipId})` }}>
        {src ? (
          <img
            src={src}
            alt={`Portrait of ${site.name}`}
            className={`h-full w-full object-cover grayscale contrast-[1.15] mix-blend-luminosity ${position}`}
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-7xl font-black text-white">UA</div>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const photo = getImage('profile')
  const resume = getResume()

  return (
    <section id="top" className="relative z-10 flex min-h-svh items-center overflow-hidden pt-16">
      <svg
        viewBox="0 0 100 90"
        className="pointer-events-none absolute -bottom-10 right-[8%] h-80 w-80 text-white/[0.035]"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        aria-hidden="true"
      >
        <path d="M50 8 92 82H8Z" />
      </svg>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 sm:px-8 md:grid-cols-[1fr_1.1fr] lg:px-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-64 sm:w-80 md:w-full md:max-w-sm"
        >
          <Portrait src={photo} />
        </motion.div>

        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold uppercase tracking-[0.4em] text-muted"
          >
            {site.name}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-4 text-6xl font-black uppercase leading-none tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            Creative
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.62em' }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="mt-4 text-xl font-bold uppercase text-white sm:text-2xl"
          >
            AI Developer
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-lg font-light uppercase tracking-wider text-muted sm:text-xl"
          >
            {site.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-white/70 md:mx-0"
          >
            {hero.headline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-85"
            >
              Portfolio
            </a>
            {resume && (
              <a
                href={resume}
                download="Udit_Adhikari_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
              >
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
