import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react'
import { Button } from '@/components/Button'
import { FlowConnector } from '@/components/FlowConnector'
import { KanbanCard } from '@/components/KanbanCard'
import { LogRow } from '@/components/LogRow'
import { PanelHeader } from '@/components/PanelHeader'
import type { CrmCardId, JourneyFrame, LeadJourney as LeadJourneyData } from '@/data/case-sob-medida'
import { cn } from '@/lib/utils'

// How long each frame stays on screen before the next one, in ms. The typing frame ends when the typing does.
const frameDuration = [900, 0, 1400, 1800, 2000, 1800]
const typeDelay = 45
const spring = { type: 'spring', stiffness: 260, damping: 30 } as const

type Field = LeadJourneyData['page']['fields'][number]
const typedLength = (fields: Field[]) => fields.reduce((sum, field) => sum + (field.picked ? 0 : field.value.length), 0)

/*
  "Jornada do lead" panel: the landing page form fills in and is sent, the lead is born in "Novo lead", the AI agent
  qualifies it and it moves to "Qualificado" and then "Proposta", while the log below fills in (Figma 46:190 on the
  Estados page). It plays once, only while the panel is on screen, and stops on the last frame. With reduced motion
  it starts on the last frame and replays without movement or typing. Log rows and the card that has not arrived
  yet keep their space (invisible) so the page below does not jump.
*/
export function LeadJourney({ journey, className }: { journey: LeadJourneyData; className?: string }) {
  const { frames, page, activeCard } = journey
  const lastFrame = frames.length - 1
  // Typing happens one character per step over the typed fields, then one more step picks the select fields.
  const typedChars = typedLength(page.fields)
  const typingSteps = typedChars + 1
  // The moving card is not in the CRM before the form is sent. Below lg, where the columns stack, an invisible card
  // holds its height at the end of the first column; from lg the page column is taller than the kanban anyway.
  const ghostDetail = frames.find((f) => f.activeDetail)?.activeDetail ?? ''

  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reduceMotion = useReducedMotion()
  const [frame, setFrame] = useState(() => (reduceMotion ? lastFrame : 0))
  const [typed, setTyped] = useState(0)
  const [paused, setPaused] = useState(false)

  const current = frames[frame]
  const done = frame === lastFrame
  const playing = inView && !paused && !done

  useEffect(() => {
    if (!playing) return
    const next = () =>
      setFrame((f) => (reduceMotion && frames[f + 1]?.form === 'typing' ? f + 2 : f + 1))
    let timer: ReturnType<typeof setTimeout>
    if (current.form === 'typing') {
      timer =
        typed < typingSteps
          ? setTimeout(() => setTyped((n) => n + 1), typed === typedChars ? 300 : typeDelay)
          : setTimeout(next, 600)
    } else {
      timer = setTimeout(next, frameDuration[frame])
    }
    return () => clearTimeout(timer)
  }, [playing, frame, typed, current.form, reduceMotion, frames, typedChars, typingSteps])

  const { controls } = journey
  const control = done
    ? {
        label: controls.replay,
        onClick: () => {
          setFrame(0)
          setTyped(0)
          setPaused(false)
        },
      }
    : { label: paused ? controls.resume : controls.pause, onClick: () => setPaused((p) => !p) }

  const previous = frame > 0 ? frames[frame - 1] : undefined
  const isNew = (id: CrmCardId) =>
    previous !== undefined && !Object.values(previous.columns).some((ids) => ids.includes(id))
  const activeInCrm = Object.values(current.columns).some((ids) => ids.includes(activeCard))
  const cardTransition = reduceMotion ? { duration: 0 } : spring

  return (
    <section
      ref={ref}
      className={cn('flex flex-col overflow-hidden rounded-lg border border-border-default bg-bg-surface', className)}
    >
      <PanelHeader
        titleAs="h4"
        title={journey.title}
        action={
          <button
            type="button"
            onClick={control.onClick}
            className="shrink-0 rounded-sm text-caption whitespace-nowrap text-text-secondary transition-colors hover:text-text-primary"
          >
            {control.label}
          </button>
        }
      />

      <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-stretch">
        <div className="flex flex-col gap-2 lg:w-85 lg:shrink-0">
          <p className="flex justify-between gap-2 text-caption text-text-secondary">
            <span>{page.label}</span> <span className="min-w-0 truncate">{page.url}</span>
          </p>
          <LandingPage page={page} form={current.form} typed={typed} typingSteps={typingSteps} />
        </div>

        <div className="flex justify-center lg:items-center">
          <FlowConnector />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="flex justify-between gap-2 text-caption text-text-secondary">
            <span>{journey.crm.label}</span> <span>{journey.crm.meta}</span>
          </p>
          <LayoutGroup id="lead-journey">
            <div className="flex flex-col gap-2.5 lg:flex-row">
              {journey.columns.map((column, columnIndex) => {
                const ids = current.columns[column.id]
                return (
                  <div key={column.id} className="flex flex-col gap-2 lg:min-w-0 lg:flex-1">
                    <p className="flex justify-between gap-2 text-caption whitespace-nowrap text-text-secondary">
                      <span>{column.label}</span> <span>{ids.length}</span>
                    </p>
                    <ul className="flex flex-col gap-2">
                      {ids.map((id) => {
                        const active = id === activeCard
                        return (
                          <motion.li
                            key={id}
                            layoutId={id}
                            transition={cardTransition}
                            initial={isNew(id) && !reduceMotion ? { opacity: 0, y: -8 } : false}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <KanbanCard
                              {...journey.cards[id]}
                              detail={active ? current.activeDetail : journey.cards[id].detail}
                              active={active}
                            />
                          </motion.li>
                        )
                      })}
                      {columnIndex === 0 && !activeInCrm && (
                        <li aria-hidden="true" className="invisible lg:hidden">
                          <KanbanCard {...journey.cards[activeCard]} detail={ghostDetail} />
                        </li>
                      )}
                    </ul>
                  </div>
                )
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>

      <ol className="flex flex-col gap-2 px-4 pt-2 pb-4">
        {journey.log.map((entry, i) => {
          const visible = i < current.logCount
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

// The school's landing page as the visitor fills it in. A picture of the client's page, so nothing in it is an action.
type LandingPageProps = { page: LeadJourneyData['page']; form: JourneyFrame['form']; typed: number; typingSteps: number }

function LandingPage({ page, form, typed, typingSteps }: LandingPageProps) {
  const fields = page.fields.map((field, i) => {
    const start = typedLength(page.fields.slice(0, i))
    let shown = ''
    if (form === 'sent') shown = field.value
    else if (form === 'typing') {
      if (field.picked) shown = typed >= typingSteps ? field.value : ''
      else shown = field.value.slice(0, Math.max(0, typed - start))
    }
    const typing = form === 'typing' && !field.picked && shown.length > 0 && shown.length < field.value.length
    return { placeholder: field.placeholder, shown, typing }
  })

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border-default bg-bg-raised p-3.5 break-words">
      <p className="text-caption text-text-accent">{page.eyebrow}</p>
      <p className="text-heading-card text-text-primary">{page.title}</p>
      {fields.map((field) => (
        <p
          key={field.placeholder}
          className={cn(
            'rounded-sm border border-border-strong bg-bg-inset px-3 py-2 text-caption',
            field.shown ? 'text-text-primary' : 'text-text-secondary',
          )}
        >
          {field.shown || field.placeholder}
          {field.typing && (
            <span aria-hidden="true" className="ml-px inline-block h-3 w-px translate-y-0.5 bg-text-primary" />
          )}
        </p>
      ))}
      <div inert>
        <Button label={form === 'sent' ? page.sent : page.action} className="w-full" />
      </div>
    </div>
  )
}
