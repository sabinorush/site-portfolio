import { useEffect, useMemo, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { Button } from '@/components/Button'
import { ChatBubble } from '@/components/ChatBubble'
import { TraceRow } from '@/components/TraceRow'
import { caseAgente } from '@/data/case-agente'
import { cn } from '@/lib/utils'
import { buildFrames } from './demoFrames'

const demo = caseAgente.demo

// Messages not reached yet keep their place (opacity 0), so the box does not grow while the demo plays.
const enter = 'transition-[opacity,translate] duration-300'
const hidden = 'translate-y-1.5 opacity-0'
// Figma: bubbles fill the width on mobile; 320 (customer) and 330 (agent) wide on desktop.
const customerWidth = 'w-full lg:w-80'
const agentWidth = 'w-full lg:w-82.5'

/*
  WhatsApp chat of a dental clinic beside the agent's execution trace (Figma 8:74, frames 30:97).
  Plays once when it enters the viewport and ends in the complete state with a replay button. With reduced
  motion it shows the complete state and never plays. The transcript stays in the accessibility tree the whole
  time, so screen readers get the full conversation without live announcements.
*/
export function AgentDemo() {
  const frames = useMemo(() => buildFrames(demo.turns), [])
  const last = frames.length - 1
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(0)
  const frame = frames[reduceMotion ? last : step]

  useEffect(() => {
    if (!inView || reduceMotion || frame.done) return
    const timer = setTimeout(() => setStep((s) => s + 1), frame.hold)
    return () => clearTimeout(timer)
  }, [inView, reduceMotion, frame])

  return (
    <div
      ref={ref}
      role="group"
      aria-label={demo.label}
      className="flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface lg:flex-row"
    >
      <div className="flex flex-col lg:w-117.5 lg:shrink-0">
        <div className="flex items-start justify-between gap-3 border-b border-border-default px-4 py-3 whitespace-nowrap">
          <p className="text-body-s text-text-secondary">
            <span aria-hidden="true" className="text-text-accent">
              ●{' '}
            </span>
            <span className="text-text-primary">{demo.clinic}</span> · {demo.channel}
          </p>
          <p className="text-mono-s text-text-secondary">{demo.clock}</p>
        </div>
        <ol className="flex flex-1 flex-col gap-2.5 bg-bg-inset p-4">
          {demo.turns.flatMap((turn, i) => {
            const customerShown = 2 * i < frame.messages
            const replyShown = 2 * i + 1 < frame.messages
            const typing = frame.typing && frame.messages === 2 * i + 1
            return [
              <li key={`c${i}`} className="flex">
                <span className="sr-only">{demo.customerLabel}: </span>
                <ChatBubble
                  tone="incoming"
                  message={turn.customer}
                  className={cn(customerWidth, enter, !customerShown && hidden)}
                />
              </li>,
              <li key={`a${i}`} className="grid justify-items-end">
                <span className="sr-only">{demo.agentLabel}: </span>
                <ChatBubble
                  tone="outgoing"
                  message={turn.reply}
                  className={cn('col-start-1 row-start-1 self-start', agentWidth, enter, !replyShown && hidden)}
                />
                {typing && (
                  <ChatBubble
                    tone="outgoing"
                    typing
                    message={demo.typing}
                    announceTyping={false}
                    aria-hidden="true"
                    className={cn('col-start-1 row-start-1 self-start', agentWidth)}
                  />
                )}
              </li>,
            ]
          })}
        </ol>
      </div>

      <div className="flex flex-col border-t border-border-default bg-bg-page lg:min-w-0 lg:flex-1 lg:border-t-0 lg:border-l">
        <div className="flex items-start justify-between gap-3 border-b border-border-default px-4 py-3 whitespace-nowrap">
          <p className="text-mono-m text-text-primary">{demo.traceTitle}</p>
          <p className="text-body-s text-text-secondary">
            {frame.done ? demo.traceSummary : demo.traceProgress(frame.steps, demo.trace.length)}
          </p>
        </div>
        <ol>
          {demo.trace.map((row, i) => (
            <li key={row.time + row.call}>
              <TraceRow
                {...row}
                dimmed={!frame.done && i < frame.litFrom}
                className={cn('gap-3 lg:gap-4', i >= frame.steps && 'opacity-0')}
              />
            </li>
          ))}
        </ol>
        {!reduceMotion && (
          <div className={cn('mt-auto px-4 pt-2 pb-4', !frame.done && 'invisible')}>
            <Button variant="secondary" label={demo.replay} onClick={() => setStep(0)} />
          </div>
        )}
      </div>
    </div>
  )
}
