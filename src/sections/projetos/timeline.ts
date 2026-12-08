import { createContext, useContext } from 'react'
import { cubicBezier, easeIn, easeInOut, easeOut, interpolate, useTransform, type EasingFunction, type MotionValue } from 'motion/react'

/*
  Every journey runs on one clock: a progress value from 0 to 1 that loops over the journey's duration (8 s
  for the shop, 9.2 s for the WhatsApp chat, 7 s for the others, as in Figma). Each animated element maps
  that progress to its keyframes, with the same times and easings as the Figma timeline
  (get_motion_context of the "Jornada" frames). One clock keeps the three phones in sync, lets the mobile
  tabs jump to a step, and lets reduced motion park everything on a still frame.
*/
export type Ease = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | readonly [number, number, number, number]

// Keyframes of one property: progress points (0..1), values at those points, and the easing between them.
export type Track = { at: readonly number[]; v: readonly number[]; ease?: readonly Ease[] }

export const track = (at: readonly number[], v: readonly number[], ease?: readonly Ease[]): Track => ({ at, v, ease })

// The overshoot curve Figma uses for "pop" entrances.
export const POP = [0.45, 1.45, 0.8, 1] as const
export const SMOOTH = [0.5, 0, 0.5, 1] as const

const namedEases: Record<Exclude<Ease, readonly number[]>, EasingFunction> = {
  linear: (t) => t,
  easeIn,
  easeOut,
  easeInOut,
}

function toEasing(ease: Ease): EasingFunction {
  return typeof ease === 'string' ? namedEases[ease] : cubicBezier(...ease)
}

function sampler(t: Track) {
  return interpolate([...t.at], [...t.v], { ease: t.ease?.map(toEasing), clamp: true })
}

export type Clock = { progress: MotionValue<number>; durationMs: number; seek: (p: number) => void; reduced: boolean }

export const ClockContext = createContext<Clock | null>(null)

function useClock() {
  const clock = useContext(ClockContext)
  if (!clock) throw new Error('Journey animations must be inside <JourneyClock>')
  return clock
}

export const useJourneyClock = useClock

// A progress-driven value. Without a track it stays at `fallback`, so callers can call it unconditionally.
export function useTrack(t: Track | undefined, fallback = 0) {
  const { progress } = useClock()
  const sample = t ? sampler(t) : () => fallback
  return useTransform(progress, (p) => sample(p))
}

// A color that moves from one CSS color to another as its track goes from 0 to 1.
export type ColorTrack = { from: string; to: string; track: Track }

export function useColorTrack(c: ColorTrack | undefined) {
  const { progress } = useClock()
  const sample = c ? sampler(c.track) : () => 0
  return useTransform(progress, (p) => {
    if (!c) return ''
    const mix = Math.round(sample(p) * 1000) / 10
    return `color-mix(in srgb, ${c.to} ${mix}%, ${c.from})`
  })
}
