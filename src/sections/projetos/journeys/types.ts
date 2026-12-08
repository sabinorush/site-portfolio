import type { ComponentType } from 'react'
import { SMOOTH, track, type Track } from '../timeline'

// The three phones of a journey, in order. Each renders its own <Phone> with the screen and its animations.
export type JourneyScreens = readonly [ComponentType, ComponentType, ComponentType]

type Three<T> = readonly [T, T, T]

export type StepMotion = { opacity?: Track; x?: Track; y?: Track }

/*
  When each step of a journey comes in, from the Figma timelines. Desktop shows the three phones side by
  side: steps 2 and 3 brighten in turn while the arrows draw. Mobile shows one phone at a time under tabs.
*/
export type JourneyTiming = {
  durationMs: number
  desktop: {
    steps: Three<StepMotion>
    arrows: readonly [{ reveal: Track; opacity: Track }, { reveal: Track; opacity: Track }]
    // Progress shown with reduced motion: every step lit, before the loop fades out.
    still: number
  }
  mobile: {
    steps: Three<StepMotion>
    // How lit each tab label is (0 secondary, 1 primary).
    tabs: Three<Track>
    // Position of the tab underline, in tab widths.
    indicator: Track
    // Progress where tabs 2, 3 and then 1 again take over (the middle of each swap).
    bounds: Three<number>
    // Where a tapped tab jumps to, and what reduced motion shows for each tab.
    starts: Three<number>
    stills: Three<number>
  }
}

type Marks = {
  durationMs: number
  // Steps 2 and 3 start here; mobile switches tabs over `swap`; everything fades out from `fade`.
  s2: number
  s3: number
  swap: number
  rise: number
  settle: number
  arrows: readonly [readonly [number, number], readonly [number, number]]
  desktopFade: number
  desktopFadeEnd: number
  arrowFadeEnd: number
  mobileEnd: number
}

function buildTiming(m: Marks): JourneyTiming {
  const desktopStep = (s: number): StepMotion => ({
    opacity:
      m.desktopFadeEnd < 1
        ? track([0, s, s + m.rise, m.desktopFade, m.desktopFadeEnd, 1], [0.3, 0.3, 1, 1, 0.3, 0.3], ['linear', 'easeOut', SMOOTH, 'easeInOut', 'linear'])
        : track([0, s, s + m.rise, m.desktopFade, 1], [0.3, 0.3, 1, 1, 0.3], ['linear', 'easeOut', SMOOTH, 'easeInOut']),
    y: track([0, s, s + m.settle, 1], [10, 10, 0, 0], ['linear', 'easeOut', 'linear']),
  })
  const arrow = ([from, to]: readonly [number, number]) => ({
    reveal: track([0, from, to, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear']),
    opacity: track([0, m.desktopFade, m.arrowFadeEnd, 1], [1, 1, 0, 0], ['linear', 'easeIn', 'linear']),
  })
  const { s2, s3, swap, mobileEnd: end } = m
  // Step 1 jumps from the left to the right 10 ms before it slides back in.
  const jump = end - 10 / m.durationMs
  const tabOn = ['linear', 'easeInOut', SMOOTH, 'easeInOut'] as const
  return {
    durationMs: m.durationMs,
    desktop: {
      steps: [{}, desktopStep(s2), desktopStep(s3)],
      arrows: [arrow(m.arrows[0]), arrow(m.arrows[1])],
      still: m.desktopFade - 0.01,
    },
    mobile: {
      steps: [
        {
          opacity: track([0, s2, s2 + swap, end, 1], [1, 1, 0, 0, 1], ['linear', 'easeIn', SMOOTH, 'easeOut']),
          x: track([0, s2, s2 + swap, jump, end, 1], [0, 0, -24, -24, 24, 0], ['linear', 'easeIn', SMOOTH, 'linear', 'easeOut']),
        },
        {
          opacity: track([0, s2, s2 + swap, s3, s3 + swap, 1], [0, 0, 1, 1, 0, 0], ['linear', 'easeOut', SMOOTH, 'easeIn', 'linear']),
          x: track([0, s2, s2 + swap, s3, s3 + swap, 1], [24, 24, 0, 0, -24, -24], ['linear', 'easeOut', SMOOTH, 'easeIn', 'linear']),
        },
        {
          opacity: track([0, s3, s3 + swap, end, 1], [0, 0, 1, 1, 0], ['linear', 'easeOut', SMOOTH, 'easeIn']),
          x: track([0, s3, s3 + swap, end, 1], [24, 24, 0, 0, -24], ['linear', 'easeOut', SMOOTH, 'easeIn']),
        },
      ],
      tabs: [
        track([0, s2, s2 + swap, end, 1], [1, 1, 0, 0, 1], tabOn),
        track([0, s2, s2 + swap, s3, s3 + swap, 1], [0, 0, 1, 1, 0, 0], [...tabOn, 'linear']),
        track([0, s3, s3 + swap, end, 1], [0, 0, 1, 1, 0], tabOn),
      ],
      indicator: track(
        [0, s2, s2 + swap, s3, s3 + swap, end, 1],
        [0, 0, 1, 1, 2, 2, 0],
        ['linear', 'easeInOut', SMOOTH, 'easeInOut', SMOOTH, 'easeInOut'],
      ),
      bounds: [s2 + swap / 2, s3 + swap / 2, (end + 1) / 2],
      starts: [0, s2 + swap, s3 + swap],
      stills: [s2 - 0.005, s3 - 0.005, end - 0.01],
    },
  }
}

// The shop journey (Figma 112:1633 and 128:383): 8 s.
export const shopTiming = buildTiming({
  durationMs: 8000,
  s2: 0.25,
  s3: 0.4875,
  swap: 0.0375,
  rise: 0.05,
  settle: 0.0625,
  arrows: [
    [0.225, 0.288],
    [0.463, 0.525],
  ],
  desktopFade: 0.925,
  desktopFadeEnd: 1,
  arrowFadeEnd: 0.9875,
  mobileEnd: 0.95,
})

// The WhatsApp journey (Figma 120:2282 and 133:1749): 9.2 s, to fit the conversation.
export const chatTiming = buildTiming({
  durationMs: 9200,
  s2: 0.2717,
  s3: 0.5489,
  swap: 0.0326,
  rise: 0.0381,
  settle: 0.049,
  arrows: [
    [0.25, 0.299],
    [0.527, 0.576],
  ],
  desktopFade: 0.9239,
  desktopFadeEnd: 0.9891,
  arrowFadeEnd: 0.9783,
  mobileEnd: 0.9239,
})

// The other journeys (Figma 118:1273, 120:1657, 120:2856, 120:3464 and their mobile frames): 7 s.
export const caseTiming = buildTiming({
  durationMs: 7000,
  s2: 0.2857,
  s3: 0.5571,
  swap: 0.0429,
  rise: 0.0572,
  settle: 0.0714,
  arrows: [
    [0.257, 0.329],
    [0.529, 0.6],
  ],
  desktopFade: 0.9,
  desktopFadeEnd: 0.9857,
  arrowFadeEnd: 0.9714,
  mobileEnd: 0.9,
})
