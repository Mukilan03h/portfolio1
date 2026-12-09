import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Splash } from './components/sections/Splash'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hero, Nav } from './components/sections/Intro'
import { About, Experience, TechStack } from './components/sections/Core'
import { Contact, Projects } from './components/sections/Work'
import { Companion } from './components/robot/Companion'
import { hasWebGL } from './lib/robot'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [ready, setReady] = useState(false)
  const [robot] = useState(hasWebGL)
  const done = useCallback(() => setReady(true), [])
  useEffect(() => {
    document.documentElement.style.overflow = ready ? '' : 'hidden'
    if (ready) setTimeout(() => ScrollTrigger.refresh(), 400)
  }, [ready])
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
      <AnimatePresence>{!ready && <Splash onDone={done} robot={robot} />}</AnimatePresence>
      {ready && <Nav />}
      {ready && (
      <main>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Contact />
      </main>
      )}
      {robot && <Companion loading={!ready} />}
    </>
  )
}
