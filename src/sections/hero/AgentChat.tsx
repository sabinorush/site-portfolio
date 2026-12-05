import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ChatBubble } from '@/components/ChatBubble'
import { QuestionChip } from '@/components/QuestionChip'
import { hero, openingExchange, suggestedExchanges, type AgentExchange } from '@/data/hero'
import { cn } from '@/lib/utils'
import { AgentAnswer } from './AgentAnswer'

// How long the agent shows "digitando…" before each answer.
const TYPING_MS = 700

const exchangesById = new Map<string, AgentExchange>(
  [openingExchange, ...suggestedExchanges].map((exchange) => [exchange.id, exchange]),
)

function MessageRow({ from, animate, children }: { from: 'visitor' | 'agent'; animate: boolean; children: ReactNode }) {
  return (
    <motion.li
      initial={animate ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn('flex w-full', from === 'visitor' && 'justify-end')}
    >
      {children}
    </motion.li>
  )
}

// Figma "Agent Chat" (7:27 desktop, 11:14 mobile). Scripted: the opening exchange plays when the chat comes
// into view, then each suggested question the visitor clicks is added with its answer, and its chip is disabled.
// Questions clicked while the agent is typing wait their turn. With reduced motion, answers show at once.
export function AgentChat({ className }: { className?: string }) {
  const chatRef = useRef<HTMLDivElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const inView = useInView(chatRef, { once: true, amount: 0.3 })
  const reduceMotion = useReducedMotion() ?? false

  const [askedIds, setAskedIds] = useState<string[]>([openingExchange.id])
  const [answeredCount, setAnsweredCount] = useState(0)
  const started = inView || reduceMotion
  const shownAnswers = reduceMotion ? askedIds.length : answeredCount

  useEffect(() => {
    if (reduceMotion || !inView || answeredCount >= askedIds.length) return
    const timer = setTimeout(() => setAnsweredCount((count) => count + 1), TYPING_MS)
    return () => clearTimeout(timer)
  }, [reduceMotion, inView, answeredCount, askedIds.length])

  // On desktop the conversation has a fixed height: keep the newest message in sight.
  useEffect(() => {
    const log = logRef.current
    if (!log || log.scrollHeight <= log.clientHeight) return
    log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [askedIds.length, shownAnswers, reduceMotion])

  return (
    <div
      ref={chatRef}
      className={cn('flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface', className)}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 border-b border-border-default px-4 py-3">
        <p className="text-body-s text-text-secondary">
          <span className="text-text-primary">{hero.chat.title}</span>
          {hero.chat.subtitle}
        </p>
        <p className="text-mono-s text-text-secondary">{hero.chat.meta}</p>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-label={hero.chat.messagesLabel}
        tabIndex={0}
        className="bg-bg-inset p-4 lg:h-93 lg:overflow-y-auto"
      >
        <ul className="flex flex-col gap-2.5">
          {started &&
            askedIds.map((id, index) => {
              // A question shows once the ones before it are answered.
              if (index > shownAnswers) return null
              const exchange = exchangesById.get(id)
              if (!exchange) return null
              const answered = index < shownAnswers
              return (
                <Fragment key={id}>
                  <MessageRow from="visitor" animate={!reduceMotion}>
                    <ChatBubble tone="outgoing" message={exchange.question} />
                  </MessageRow>
                  {answered ? (
                    <MessageRow key="answer" from="agent" animate={!reduceMotion}>
                      <AgentAnswer exchange={exchange} />
                    </MessageRow>
                  ) : (
                    <MessageRow key="typing" from="agent" animate={!reduceMotion}>
                      <ChatBubble tone="incoming" message={hero.chat.typing} typing />
                    </MessageRow>
                  )}
                </Fragment>
              )
            })}
        </ul>
      </div>

      <ul aria-label={hero.chat.questionsLabel} className="flex flex-wrap gap-2 border-t border-border-default px-4 pt-3 pb-1.5">
        {suggestedExchanges.map((exchange) => (
          <li key={exchange.id}>
            <QuestionChip
              label={exchange.question}
              disabled={askedIds.includes(exchange.id)}
              onClick={() => setAskedIds((ids) => (ids.includes(exchange.id) ? ids : [...ids, exchange.id]))}
            />
          </li>
        ))}
      </ul>
      <p className="px-4 pb-3.5 text-caption text-text-secondary">{hero.chat.note}</p>
    </div>
  )
}
