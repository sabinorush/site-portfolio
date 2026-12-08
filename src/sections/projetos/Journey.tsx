import { useEffect, useId, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import type { JourneyStepCopy } from '@/data/projetos'
import seta from '@/assets/projetos/seta.svg'
import { Anim } from './Anim'
import { ClockContext, useJourneyClock, useTrack, type Clock } from './timeline'
import type { JourneyScreens, JourneyTiming } from './journeys/types'

type JourneyProps = {
  screens: JourneyScreens
  timing: JourneyTiming
  steps: readonly [JourneyStepCopy, JourneyStepCopy, JourneyStepCopy]
  label: string
}

// Runs the journey's clock while the phones are on screen (see timeline.ts).
type JourneyClockProps = {
  durationMs: number
  // Element whose visibility starts and stops the loop.
  viewRef: RefObject<Element | null>
  // Progress shown when the visitor prefers reduced motion: a moment where every step is complete.
  still: number
  children: ReactNode
}

function JourneyClock({ durationMs, viewRef, still, children }: JourneyClockProps) {
  const reduced = useReducedMotion() ?? false
  const progress = useMotionValue(reduced ? still : 0)
  const inView = useInView(viewRef, { amount: 0.2 })
  const playing = inView && !reduced

  useEffect(() => {
    if (reduced) progress.set(still)
  }, [reduced, still, progress])

  useAnimationFrame((_, delta) => {
    if (!playing) return
    progress.set((progress.get() + delta / durationMs) % 1)
  })

  const clock = useMemo<Clock>(() => ({ progress, durationMs, seek: (p) => progress.set(p), reduced }), [progress, durationMs, reduced])
  return <ClockContext.Provider value={clock}>{children}</ClockContext.Provider>
}

function Caption({ step }: { step: JourneyStepCopy }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center whitespace-nowrap">
      <p className="text-body-m-medium text-text-primary">{step.title}</p>
      <p className="text-body-s text-text-secondary">{step.caption}</p>
    </div>
  )
}

// Figma "Jornada" on desktop (112:1633): the three phones side by side, joined by arrows that draw in turn.
export function DesktopJourney({ screens, timing, steps, label }: JourneyProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { desktop } = timing
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className="flex items-start justify-center overflow-hidden rounded-lg border border-border-default bg-bg-surface px-6 pt-12 pb-10"
    >
      <JourneyClock durationMs={timing.durationMs} viewRef={ref} still={desktop.still}>
        {screens.map((Screen, i) => (
          <div key={steps[i].title} className="flex">
            {i > 0 && (
              <div aria-hidden="true" className="relative h-[484px] w-[72px] shrink-0">
                <Anim
                  className="absolute top-[234.64px] left-4 h-[14.73px] w-[41px]"
                  reveal={desktop.arrows[i - 1].reveal}
                  opacity={desktop.arrows[i - 1].opacity}
                >
                  <img src={seta} alt="" width={41} height={14.73} className="block h-[14.73px] w-[41px]" />
                </Anim>
              </div>
            )}
            <Anim className="flex w-[280px] shrink-0 flex-col items-center gap-6" {...desktop.steps[i]}>
              <Screen />
              <Caption step={steps[i]} />
            </Anim>
          </div>
        ))}
      </JourneyClock>
    </div>
  )
}

// Which tab the loop is on, as React state (it changes three times per loop).
function useActiveStep(timing: JourneyTiming) {
  const { progress } = useJourneyClock()
  const [b1, b2, b3] = timing.mobile.bounds
  const stepAt = (p: number) => (p < b1 || p >= b3 ? 0 : p < b2 ? 1 : 2)
  const [active, setActive] = useState(() => stepAt(progress.get()))
  useMotionValueEvent(progress, 'change', (p) => setActive(stepAt(p)))
  return active
}

function Stage({ screens, timing, steps }: Omit<JourneyProps, 'label'>) {
  const { seek, reduced } = useJourneyClock()
  const { mobile } = timing
  const active = useActiveStep(timing)
  const indicator = useTrack(mobile.indicator)
  const indicatorX = useTransform(indicator, (v) => `${v * 100}%`)
  const id = useId()
  const goTo = (i: number) => seek(reduced ? mobile.stills[i] : mobile.starts[i])

  return (
    <>
      <div role="tablist" aria-label="Passos da jornada" className="relative flex w-full border-b border-border-default px-4">
        {steps.map((step, i) => (
          <button
            key={step.tab}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => goTo(i)}
            onKeyDown={(event) => {
              const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
              if (!delta) return
              const next = (i + delta + steps.length) % steps.length
              goTo(next)
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
            className="flex min-w-0 flex-1 justify-center py-3.5"
          >
            <Anim
              as="span"
              className="text-[14px] leading-normal font-medium whitespace-nowrap"
              color={{ from: 'var(--color-text-secondary)', to: 'var(--color-text-primary)', track: mobile.tabs[i] }}
            >
              {step.tab}
            </Anim>
          </button>
        ))}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 -bottom-px h-0.5">
          <motion.div className="h-0.5 w-1/3 rounded-[1px] bg-bg-accent" style={{ x: indicatorX }} />
        </div>
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="relative h-[561px] w-[280px]">
        {screens.map((Screen, i) => (
          <Anim key={steps[i].title} aria-hidden={active !== i} className="absolute inset-0 flex flex-col items-center gap-6" {...mobile.steps[i]}>
            <Screen />
            <Caption step={steps[i]} />
          </Anim>
        ))}
      </div>
    </>
  )
}

/*
  Figma "Jornada" on mobile (127:1942, stage "Palco" 128:391): one phone at a time under tabs that advance
  with the loop. A tapped tab jumps the loop to its step.
*/
export function MobileJourney({ screens, timing, steps, label }: JourneyProps) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className="flex w-full flex-col items-center gap-4 overflow-hidden rounded-lg border border-border-default bg-bg-surface pt-2 pb-6"
    >
      <JourneyClock durationMs={timing.durationMs} viewRef={ref} still={timing.mobile.stills[0]}>
        <Stage screens={screens} timing={timing} steps={steps} />
      </JourneyClock>
    </div>
  )
}
