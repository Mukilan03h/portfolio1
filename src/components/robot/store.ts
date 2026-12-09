/* Shared state for Byte: which section he is talking about, line per section, taps,
 * and whether the phone bar is open. */
import { useSyncExternalStore } from 'react'
import type { SectionId } from '../../lib/robot'

type State = { active: SectionId; lines: Partial<Record<SectionId, number>>; poke: number; happy: boolean; open: boolean }

let s: State = { active: 'top', lines: {}, poke: 0, happy: false, open: true }
const subs = new Set<() => void>()
const set = (p: Partial<State>) => {
  s = { ...s, ...p }
  subs.forEach((f) => f())
}
let happyTimer: ReturnType<typeof setTimeout> | undefined

export const robot = {
  get: () => s,
  /* a new section: talk about it, and open the phone bar again */
  setActive(active: SectionId) {
    if (active !== s.active) set({ active, open: true })
  },
  setOpen(open: boolean) {
    if (open !== s.open) set({ open })
  },
  /* tap: hop, smile, and move the section on to its next line */
  tap(id: SectionId) {
    set({ poke: s.poke + 1, happy: true, open: true, lines: { ...s.lines, [id]: (s.lines[id] ?? 0) + 1 } })
    clearTimeout(happyTimer)
    happyTimer = setTimeout(() => set({ happy: false }), 1100)
  },
}

export const useRobot = () =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      return () => subs.delete(cb)
    },
    robot.get,
  )
