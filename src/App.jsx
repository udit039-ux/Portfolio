import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Services } from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import { Confetti, ScrollCue, SectionCounter, SocialRail, useActiveSection } from './components/Chrome'
import { site } from './data'

export default function App() {
  const active = useActiveSection()

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Confetti />
      <Nav active={active} />
      <SocialRail />
      <SectionCounter active={active} />
      <ScrollCue active={active} />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Contact />
      </main>
      <footer className="relative z-10 py-10 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
        <p>
          © {site.name} · {site.domain}
        </p>
      </footer>
    </>
  )
}
