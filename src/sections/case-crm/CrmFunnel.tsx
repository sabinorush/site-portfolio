import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react'
import { KanbanCard } from '@/components/KanbanCard'
import { LogRow } from '@/components/LogRow'
import { caseCrm } from '@/data/case-crm'
import { cn } from '@/lib/utils'

const { funnel } = caseCrm
const lastFrame = funnel.frames.length - 1
// How long each frame stays on screen before the next one, in ms.
const frameDuration = [1600, 2200]
const spring = { type: 'spring', stiffness: 260, damping: 30 } as const

/*
  "Funil no CRM" panel (Figma 8:232 / 11:121) playing the frames of Figma 14:4: the active card moves from
  "Novo lead" to "Qualificado" to "Proposta" while the log fills in. It plays once, only while the panel is on
  screen, and stops on the last frame. With reduced motion it starts on the last frame and replays without movement.
  Log rows that have not happened yet keep their space (invisible) so the page below does not jump.
*/
export function CrmFunnel({ className }: { className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [frame, setFrame] = useState(() => (reduceMotion ? lastFrame : 0))
  const [paused, setPaused] = useState(false)

  const done = frame === lastFrame
  const playing = inView && !paused && !done

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setFrame((f) => f + 1), frameDuration[frame])
    return () => clearTimeout(timer)
  }, [playing, frame])

  const { controls } = funnel
  const control = done
    ? {
        label: controls.replay,
        onClick: () => {
          setFrame(0)
          setPaused(false)
        },
      }
    : { label: paused ? controls.resume : controls.pause, onClick: () => setPaused((p) => !p) }

  const { columns, logCount } = funnel.frames[frame]
  const cardTransition = reduceMotion ? { duration: 0 } : spring

  return (
    <section
      ref={ref}
      className={cn('flex flex-col overflow-hidden rounded-lg border border-border-default bg-bg-surface', className)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border-default px-4 py-3">
        <h3 className="min-w-0 flex-1 text-body-s-medium text-text-primary">{funnel.title}</h3>
        <button
          type="button"
          onClick={control.onClick}
          className="shrink-0 rounded-sm text-caption whitespace-nowrap text-text-secondary transition-colors hover:text-text-primary"
        >
          {control.label}
        </button>
      </div>

      <LayoutGroup id="crm-funnel">
        <div className="flex flex-col gap-2.5 px-4 pt-4 pb-2 lg:flex-row">
          {funnel.columns.map((column) => (
            <div key={column.id} className="flex flex-col gap-2 lg:min-w-0 lg:flex-1">
              <p className="flex justify-between gap-2 text-caption whitespace-nowrap text-text-secondary">
                <span>{column.label}</span>{' '}
                <span>{columns[column.id].length}</span>
              </p>
              <ul className="flex flex-col gap-2">
                {columns[column.id].map((id) => (
                  <motion.li key={id} layoutId={id} transition={cardTransition}>
                    <KanbanCard {...funnel.cards[id]} active={id === funnel.activeCard} />
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </LayoutGroup>

      <ol className="flex flex-col gap-2 px-4 pt-2 pb-4">
        {funnel.log.map((entry, i) => {
          const visible = i < logCount
          return (
            <li
              key={i}
              aria-hidden={!visible}
              className={cn('transition-opacity duration-300', visible ? 'opacity-100' : 'opacity-0')}
            >
              <LogRow time={entry.time} text={entry.text} />
            </li>
          )
        })}
      </ol>
    </section>
  )
}
