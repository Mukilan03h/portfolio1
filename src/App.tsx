import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hero, Nav } from './components/sections/Intro'
import { About, CodeShowcase, Experience, Services, TechStack } from './components/sections/Core'
import { ChatBuddy, Contact, Education, GitHubSection, Projects } from './components/sections/Work'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!
      const el = id === '#top' ? 0 : document.querySelector(id)
      if (el === null) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement | number, { offset: -80 })
    }
    document.addEventListener('click', onClick)
    return () => {
      gsap.ticker.remove(tick)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <CodeShowcase />
        <Experience />
        <Projects />
        <GitHubSection />
        <Education />
        <Contact />
      </main>
      <aside aria-label="Chat assistant">
        <ChatBuddy />
      </aside>
    </>
  )
}
