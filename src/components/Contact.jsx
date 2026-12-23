import { useState } from 'react'
import { Check, Copy, Mail, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon, Reveal, Section } from './ui'
import { contact, site } from '../data'

// Set VITE_CONTACT_ENDPOINT to your deployed Cloudflare Worker URL (see worker/ and README).
// Without it, the form falls back to opening the visitor's email app.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))

    if (!ENDPOINT) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none'

  return (
    <Section id="contact" eyebrow="07 / Contact" title={contact.heading}>
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-300">{contact.text}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {contact.availableFor.map((a) => (
              <li key={a} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink hover:opacity-90"
            >
              <Mail className="h-4 w-4" /> {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5"
            >
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <div className="mt-6 flex gap-5 text-sm text-slate-400">
            <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card space-y-4 p-6">
            {/* honeypot: real visitors never see or fill this */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs text-slate-400">Name</span>
                <input name="name" required maxLength={100} className={field} placeholder="Your name" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs text-slate-400">Email</span>
                <input name="email" type="email" required maxLength={200} className={field} placeholder="you@company.com" autoComplete="email" />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs text-slate-400">What do you need help with?</span>
              <textarea name="message" required rows={5} maxLength={4000} className={field} placeholder="A short description of the task, timeline and budget if you have one." />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink hover:opacity-90 disabled:opacity-60"
            >
              <Send className="h-4 w-4" /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status === 'sent' && <span className="text-accent">Thanks! Your message was sent. I&apos;ll reply by email.</span>}
              {status === 'error' && (
                <span className="text-red-400">
                  Couldn&apos;t send that. Please email me directly at {site.email}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
