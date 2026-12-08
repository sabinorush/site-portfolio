import type { Transition } from 'motion/react'

/*
  Entry animation of the first screen (Figma "v2 · Entrada", 154:1957): the blocks fall from above in a staircase.
  Each block starts `delay` seconds after load, fades in over 0.39 s and lands over 0.56 s.
  The Figma prototype loops every 6 s to preview it; on the site it plays once.
*/
const LAND_EASE = [0.2, 0.8, 0.2, 1] as const

export function entryTransition(delay: number): Transition {
  return {
    opacity: { delay, duration: 0.39, ease: 'easeOut' },
    y: { delay, duration: 0.56, ease: LAND_EASE },
  }
}

// The green dot of the title falls from higher and lands with a bounce.
export const dotTransition: Transition = {
  opacity: { delay: 0.3, duration: 0.15, ease: 'easeOut' },
  y: { delay: 0.3, duration: 0.55, ease: [0.45, 1.45, 0.8, 1] },
}

// Seconds after load at which each block of the first screen starts.
export const entryDelays = {
  header: 0,
  titleLine1: 0.08,
  titleLine2: 0.16,
  who: 0.38,
  lead: 0.42,
  actions: 0.46,
  chat: 0.54,
  proof: 0.7,
  // Inside the chat: the welcome message, then the scripted first question.
  chatWelcome: 1.25,
  chatFirstQuestion: 1.9,
} as const
