import type { DemoTurn } from '@/data/case-agente'

/** One state of the demo animation (Figma "Estados" 30:97 shows frames of this list). */
export type DemoFrame = {
  /** Chat messages on screen, counting customer and agent messages in order. */
  messages: number
  /** "digitando…" shown in the slot of the next agent reply. */
  typing: boolean
  /** Trace steps on screen. */
  steps: number
  /** Steps before this index are dimmed: only the steps of the current turn stay lit. */
  litFrom: number
  /** Milliseconds this frame stays before the next one. */
  hold: number
  /** Last frame: everything shown and lit, with the replay button. */
  done?: boolean
}

// Each turn: the customer writes, the agent "types" while its steps show up in the trace, then the reply arrives.
export function buildFrames(turns: DemoTurn[]): DemoFrame[] {
  const frames: DemoFrame[] = [{ messages: 0, typing: false, steps: 0, litFrom: 0, hold: 400 }]
  let steps = 0
  let litFrom = 0
  turns.forEach((turn, i) => {
    frames.push({ messages: 2 * i + 1, typing: false, steps, litFrom, hold: 700 })
    litFrom = steps
    steps = turn.traceUntil
    frames.push({ messages: 2 * i + 1, typing: true, steps, litFrom, hold: 1600 })
    frames.push({ messages: 2 * i + 2, typing: false, steps, litFrom, hold: 1300 })
  })
  frames.push({ messages: 2 * turns.length, typing: false, steps, litFrom: 0, hold: 0, done: true })
  return frames
}
