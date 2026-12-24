import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'
import { GithubIcon, LinkedinIcon, Reveal } from './ui'
import { contact, site } from '../data'

const FORMSPREE_ID = 'mzegkndd'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [state, handleSubmit] = useForm(FORMSPREE_ID)

  const submitForm = (event) => {
    const form = event.currentTarget
    const email = form.elements.namedItem('email')
    const name = form.elements.namedItem('name')
    const message = form.elements.namedItem('message')
    const emailValue = email.value.trim()
    const nameValue = name.value.trim()
    const messageValue = message.value.trim()

    email.setCustomValidity(
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)
        ? ''
        : 'Enter a valid email address, such as name@example.com.',
    )
    name.setCustomValidity(nameValue.length >= 2 ? '' : 'Enter your name.')
    message.setCustomValidity(messageValue.length >= 1 ? '' : 'Enter a message.')

    if (!form.reportValidity()) {
      event.preventDefault()
    }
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

  const field =
    'box-border w-full bg-[#cfcfcf] px-5 text-sm text-ink caret-ink placeholder:text-[#555] focus:bg-accent focus:outline-none transition-colors'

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
          {state.succeeded ? (
            <p role="status" aria-live="polite" className="text-sm text-mint">
              Thanks! Your message was submitted. If you don&apos;t hear from me, email me directly at{' '}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          ) : (
            <form onSubmit={(event) => {
              submitForm(event)
              if (event.defaultPrevented) return
              handleSubmit(event)
            }} className="relative z-20 isolate flex flex-col gap-4">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="block">
                <span className="sr-only">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  className={`${field} h-10 rounded-full`}
                  placeholder="Email"
                  autoComplete="email"
                  onInput={(event) => event.currentTarget.setCustomValidity('')}
                />
                <ValidationError field="email" errors={state.errors} className="mt-1 block text-sm text-rose" />
              </label>
              <label className="block">
                <span className="sr-only">Name</span>
                <input
                  name="name"
                  required
                  maxLength={100}
                  className={`${field} h-10 rounded-full`}
                  placeholder="Name"
                  autoComplete="name"
                  onInput={(event) => event.currentTarget.setCustomValidity('')}
                />
                <ValidationError field="name" errors={state.errors} className="mt-1 block text-sm text-rose" />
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
                  onInput={(event) => event.currentTarget.setCustomValidity('')}
                />
                <ValidationError field="message" errors={state.errors} className="mt-1 block text-sm text-rose" />
              </label>

              <ValidationError errors={state.errors} className="text-sm text-rose" />
              <button
                type="submit"
                disabled={state.submitting}
                className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-85 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" /> {state.submitting ? 'Sending…' : 'Send'}
              </button>

            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
