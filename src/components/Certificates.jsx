import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { Award, BadgeCheck, ExternalLink, FileText, X } from 'lucide-react'
import { ImageSlot, Reveal, Section, Tag } from './ui'
import { badges, certificates, gallery } from '../data'
import { hasImage } from '../lib/images'

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])
  return createPortal(
    (
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.label}
        className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white shadow-lg backdrop-blur-md hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={item.src}
          alt={item.label}
          className="relative z-[101] max-h-[88vh] max-w-full object-contain rounded-xl shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        />
      </motion.div>
    ),
    document.body,
  )
}

function Verify({ url }) {
  if (!url) return null
  return (
    <a href={url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline">
      Verify <ExternalLink className="h-3 w-3" />
    </a>
  )
}

export default function Certificates() {
  const [light, setLight] = useState(null)
  const show = (src, label) => setLight({ src, label })

  return (
    <Section
      id="certificates"
      eyebrow="06 / Certificates & badges"
      title="Recognition"
      intro="Workshops, programmes and events I've completed or volunteered at, mostly through KU AI Club and student communities."
      className="bg-white/[0.015]"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.04}>
            <article className="card card-hover flex h-full flex-col overflow-hidden">
              {c.pdf ? (
                <a
                  href={c.pdf}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open certificate PDF: ${c.title}`}
                  className="flex aspect-[4/3] items-center justify-center gap-3 border-b border-white/10 bg-black/30 p-4 text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <FileText className="h-8 w-8 shrink-0 text-accent" />
                  <span>
                    <span className="block font-medium">View certificate PDF</span>
                    <span className="mt-1 block text-xs text-slate-400">Opens in a new tab</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              ) : c.image && hasImage(c.image) ? (
                <ImageSlot name={c.image} label={`Certificate: ${c.title}`} aspect="aspect-[4/3]" fit="object-contain bg-black/30" className="rounded-none border-0 border-b" onClick={show} />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center border-b border-white/10 bg-gradient-to-br from-accent/10 via-black/30 to-accent2/10 p-6 text-center">
                  <div>
                    <Award className="mx-auto h-8 w-8 text-accent/80" />
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-slate-400">Certificate record</p>
                  </div>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-accent">
                  <Award className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-widest">{c.type}</span>
                </div>
                <h3 className="mt-2 font-semibold leading-snug text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{c.issuer}</p>
                <p className="mt-1 text-xs text-slate-400">{[c.date, c.detail].filter(Boolean).join(' · ')}</p>
                <Verify url={c.verifyUrl} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-400">Badges</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {badges.map((b) => (
            <div key={b.title} className="card flex items-center gap-4 p-4">
              {hasImage(b.image) || import.meta.env.DEV ? (
                <div className="w-20 shrink-0">
                  <ImageSlot name={b.image} label={`Badge: ${b.title}`} aspect="aspect-square" fit="object-contain" onClick={show} />
                </div>
              ) : (
                <BadgeCheck className="h-10 w-10 shrink-0 text-accent2" />
              )}
              <div>
                <p className="font-medium text-white">{b.title}</p>
                <p className="text-sm text-slate-400">{b.issuer}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {b.skills.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                <Verify url={b.verifyUrl} />
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Gallery onOpen={show} />

      <AnimatePresence>{light && <Lightbox item={light} onClose={() => setLight(null)} />}</AnimatePresence>
    </Section>
  )
}

function Gallery({ onOpen }) {
  const moments = gallery.moments.filter((item) => hasImage(item.name))
  if (!moments.length) return null

  return (
    <Reveal className="mt-12">
      <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-400">Event photos</h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {moments.map((item) => (
          <ImageSlot key={item.name} name={item.name} label={item.label} aspect="aspect-[4/3]" onClick={onOpen} />
        ))}
      </div>
    </Reveal>
  )
}
