import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon, Reveal } from './ui'
import { contact, site } from '../data'

// Set VITE_CONTACT_ENDPOINT to your deployed Cloudflare Worker URL (see worker/ and README).
// Without it, the form falls back to opening the visitor's email app.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [draftUrl, setDraftUrl] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const createDraftUrl = (data) => {
    const body = `${data.message}\n\n— ${data.name} (${data.email})`
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(`Portfolio enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
  }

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
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (!ENDPOINT) {
      const gmailUrl = createDraftUrl(data)
      setDraftUrl(gmailUrl)
      setStatus('draft')
      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const result = await res.json().catch(() => null)
        const reason = typeof result?.error === 'string' ? result.error : `Contact service returned HTTP ${res.status}.`
        throw new Error(reason)
      }
      setStatus('sent')
      form.reset()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not reach the contact service.')
      setDraftUrl(createDraftUrl(data))
      setStatus('error')
    }
  }

  const field =
    'w-full bg-[#cfcfcf] px-5 text-sm text-ink placeholder:text-[#555] focus:bg-accent focus:outline-none transition-colors'

  const info = [
    {
      Icon: Mail,
      text: site.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`,
    },
    { Icon: GithubIcon, text: 'GitHub', href: site.github },
    { Icon: LinkedinIcon, text: 'LinkedIn', href: site.linkedin },
    { Icon: MapPin, text: site.location },
  ]

  return (
    <section id="contact" className="relative z-10 scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 md:grid-cols-[1fr_1.15fr] lg:px-16">
        <Reveal>
          <h2 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">Contact with me</h2>
          <span className="mt-3 block h-px w-full max-w-56 bg-white/40" />
          <p className="mt-6 text-pretty text-sm leading-relaxed text-white/70">{contact.text}</p>

          <ul className="mt-8 flex flex-col gap-6">
            {info.map(({ Icon, text, href }) => (
              <li key={text} className="flex items-center gap-5">
                <Icon className="h-5 w-5 shrink-0 text-muted" />
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="text-xs font-bold text-white hover:underline sm:text-sm"
                  >
                    {text}
                  </a>
                ) : (
                  <span className="text-xs font-bold text-white sm:text-sm">{text}</span>
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={copyEmail}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            {/* honeypot: real visitors never see or fill this */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <label className="block">
              <span className="sr-only">Email</span>
              <input name="email" type="email" required maxLength={200} className={`${field} h-10 rounded-full`} placeholder="Email" autoComplete="email" />
            </label>
            <label className="block">
              <span className="sr-only">Name</span>
              <input name="name" required maxLength={100} className={`${field} h-10 rounded-full`} placeholder="Name" autoComplete="name" />
            </label>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea
                name="message"
                required
                rows={6}
                maxLength={4000}
                className={`${field} resize-none rounded-2xl py-4`}
                placeholder="Message: what you need, timeline and budget if you have one"
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-85 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" /> {status === 'sending' ? 'Sending…' : 'Send'}
            </button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status === 'sent' && <span className="text-mint">Thanks! Your message was sent. I&apos;ll reply by email.</span>}
              {status === 'draft' && (
                <span className="text-mint">
                  If Gmail didn&apos;t open,{' '}
                  <a href={draftUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    open your prefilled draft here
                  </a>
                  .
                </span>
              )}
              {status === 'error' && (
                <span className="text-rose">
                  Couldn&apos;t send through the contact form: {errorMessage}{' '}
                  <a href={draftUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    Open a prefilled Gmail draft instead
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
