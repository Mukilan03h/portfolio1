import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hero, Loader, Nav } from './components/sections/Intro'
import { DarkBlock, Pipeline, TechMarquee, WhyMe } from './components/sections/Core'
import { ChatBuddy, Contact, Projects } from './components/sections/Work'
import { ClickSpark, Cursor } from './components/bits/effects'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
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
      lenis.scrollTo(el as HTMLElement | number, { offset: -20 })
    }
    document.addEventListener('click', onClick)
    return () => {
      gsap.ticker.remove(tick)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    if (!loading) setTimeout(() => ScrollTrigger.refresh(), 300)
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Cursor />
      <ClickSpark />
      <div className="grain" />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <DarkBlock />
        <WhyMe />
        <Pipeline />
        <TechMarquee />
        <Projects />
        <Contact />
      </main>
      <ChatBuddy />
    </>
  )
}
