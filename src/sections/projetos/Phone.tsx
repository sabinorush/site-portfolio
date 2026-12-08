import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Anim } from './Anim'
import { track, useJourneyClock, type Track } from './timeline'

// Figma "Phone" (112:174): 242 × 486 frame around a 224 × 468 screen, with the camera island on top.
// `className` replaces the screen background (the shop's off-white by default).
export function Phone({ children, className = 'bg-(--phone-screen)' }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative shrink-0 rounded-[38px] border border-(--phone-edge) bg-(--phone-body) p-2 drop-shadow-phone"
    >
      <div className={cn('relative flex h-[468px] w-[224px] flex-col overflow-hidden rounded-[30px]', className)}>
        {children}
      </div>
      <div className="absolute top-[15px] left-[calc(50%-1px)] h-[18px] w-16 -translate-x-1/2 rounded-[9px] bg-bg-page" />
    </div>
  )
}

// Status bar of every screen: clock on the left, battery on the right.
export function StatusBar({ className }: { className?: string }) {
  return (
    <div className={cn('flex w-full shrink-0 items-center justify-between pt-3 pr-[18px] pb-1 pl-5', className)}>
      <p className="text-[11px]/[1.3] font-semibold whitespace-nowrap text-(--phone-ink)">9:41</p>
      <div className="h-[9px] w-5 rounded-[2.5px] bg-(--phone-ink)" />
    </div>
  )
}

// Grows to push the screen's action button to the bottom.
export function Spacer() {
  return <div className="min-h-px w-full flex-1" />
}

/*
  Figma "Toque": a 34px accent circle that flashes where the visitor would tap. `at` is the moment it starts
  (fraction of the loop). It peaks after 0.15 s and is gone after 0.55 s; the WhatsApp journey uses a
  quicker 0.12 s and 0.45 s.
*/
type TapProps = { at: number; className: string; peakMs?: number; endMs?: number }

export function Tap({ at, className, peakMs = 150, endMs = 550 }: TapProps) {
  const { durationMs } = useJourneyClock()
  const peak = at + peakMs / durationMs
  const end = at + endMs / durationMs
  const opacity: Track = track([0, at, peak, end, 1], [0, 0, 1, 0, 0], ['linear', 'easeOut', 'easeIn', 'linear'])
  const scale: Track = track([0, at, end, 1], [0.5, 0.5, 1.25, 1.25], ['linear', 'easeOut', 'linear'])
  return (
    <Anim
      aria-hidden
      className={cn('pointer-events-none absolute size-[34px] rounded-full bg-bg-accent ring-2 ring-bg-accent', className)}
      opacity={opacity}
      scale={scale}
    />
  )
}
