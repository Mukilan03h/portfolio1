/* Script for Byte, the companion robot: one act per section.
 * Each act sets a pose, an eye style and what Byte says. Tap Byte to hear the next line. */
import { experience, projects } from './data'

export type Pose = 'wave' | 'think' | 'juggle' | 'point' | 'cheer' | 'love'
export type Eyes = 'open' | 'happy' | 'star' | 'heart'
export type SectionId = 'top' | 'about' | 'stack' | 'experience' | 'projects' | 'contact'

export const SECTIONS: SectionId[] = ['top', 'about', 'stack', 'experience', 'projects', 'contact']

const job = experience[0]

export const ACTS: Record<SectionId, { pose: Pose; eyes: Eyes; lines: string[] }> = {
  top: {
    pose: 'wave',
    eyes: 'happy',
    lines: [
      "Beep boop! I'm Byte 👋 Scroll with me and I'll tell you about Karmukilan.",
      'That little drone is Bit. Bit mostly just orbits. We are working on it.',
    ],
  },
  about: {
    pose: 'think',
    eyes: 'open',
    lines: [
      'Karmukilan builds AI that does real work: agents, retrieval and document AI, not just chatbots.',
      'His thing? The boring-but-vital parts: evaluation, latency, fallbacks and human review.',
    ],
  },
  stack: {
    pose: 'juggle',
    eyes: 'open',
    lines: [
      "These are the tools he ships with. I'm juggling a few right now. Python, LangGraph, vLLM…",
      'Local models, cloud models, GPU servers. He benchmarks them all before picking one.',
    ],
  },
  experience: {
    pose: 'point',
    eyes: 'open',
    lines: [
      `${job.role} since ${job.period.split(' ')[0]} ${job.period.split(' ')[1]}, owning AI features end to end, from data to UI.`,
      'Before that, he taught a Raspberry Pi to spot objects in real time. Respect from a fellow robot. 🤖',
    ],
  },
  projects: {
    pose: 'cheer',
    eyes: 'star',
    lines: [
      `${projects.length} systems shipped! Search, document review, voice agents, forecasting and more.`,
      'My favourite is the voice agent. It talks AND gets things done. Like me, but with APIs.',
    ],
  },
  contact: {
    pose: 'love',
    eyes: 'heart',
    lines: [
      'Liked what you saw? Say hi. He replies faster than my processor boots. 💙',
      'Grab his CV or drop an email. I will be right here, orbiting with Bit.',
    ],
  },
}

export const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}
