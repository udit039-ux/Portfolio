import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Services } from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import { site } from './data'

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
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
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        <p>
          © {site.name} · {site.domain}
        </p>
        <p className="mt-1 font-mono text-xs">Built with React, Tailwind CSS and Framer Motion</p>
      </footer>
    </>
  )
}
