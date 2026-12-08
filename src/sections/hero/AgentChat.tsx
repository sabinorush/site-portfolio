import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import onlineDot from '@/assets/hero/online.svg'
import robot from '@/assets/hero/robo.svg'
import typingDot from '@/assets/hero/ponto.svg'
import { ChatBubble } from '@/components/ChatBubble'
import { QuestionChip } from '@/components/QuestionChip'
import { hero, openingExchange, suggestedExchanges, type AgentExchange } from '@/data/hero'
import { entryDelays } from '@/lib/entry'
import { cn } from '@/lib/utils'
import { AnswerExtras } from './AnswerExtras'

// After a question: the typing dots show up after TYPING_DELAY_S and the answer replaces them at ANSWER_MS.
const TYPING_DELAY_S = 0.4
const ANSWER_MS = 1300
// The parts under an answer come in one after the other (Figma "v2 · Entrada" timeline).
const EXTRAS_DELAY_S = 0.3

const exchangesById = new Map<string, AgentExchange>(
  [openingExchange, ...suggestedExchanges].map((exchange) => [exchange.id, exchange]),
)

function Appear({ delay = 0, distance = 8, className, children }: { delay?: number; distance?: number; className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      className={cn('flex w-full flex-col', className)}
    >
      {children}
    </motion.li>
  )
}

// Figma "Digitando" (139:1913): three dots that hop one after the other.
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.25 rounded-lg border border-border-default bg-bg-raised px-3.5 py-3">
      <span className="sr-only">{hero.chat.typingLabel}</span>
      {[0, 1, 2].map((index) => (
        <motion.img
          key={index}
          src={typingDot}
          alt=""
          width={6}
          height={6}
          animate={{ y: [0, -3, 0, -3, 0] }}
          transition={{ duration: 0.6, delay: index * 0.12, repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// Figma "Agent Chat" (94:766). Scripted: after the welcome message the chat asks "Me mostra um exemplo" by itself;
// each chip the visitor clicks adds that question and its answer, and the chip is disabled. Questions clicked
// while the agent is typing wait their turn. With reduced motion everything shows at once.
// On desktop the conversation has the Figma height and scrolls; on mobile it grows.
export function AgentChat({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion() ?? false
  const logRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const [askedIds, setAskedIds] = useState<string[]>([])
  const [answeredCount, setAnsweredCount] = useState(0)
  const conversation = reduceMotion ? [openingExchange.id, ...askedIds] : askedIds
  const shownAnswers = reduceMotion ? conversation.length : answeredCount

  useEffect(() => {
    if (reduceMotion) return
    const timer = setTimeout(
      () => setAskedIds((ids) => (ids.includes(openingExchange.id) ? ids : [openingExchange.id, ...ids])),
      entryDelays.chatFirstQuestion * 1000,
    )
    return () => clearTimeout(timer)
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion || answeredCount >= askedIds.length) return
    const timer = setTimeout(() => setAnsweredCount((count) => count + 1), ANSWER_MS)
    return () => clearTimeout(timer)
  }, [reduceMotion, answeredCount, askedIds.length])

  // Keep the newest message in sight while the conversation grows past the desktop height.
  useEffect(() => {
    const log = logRef.current
    const list = listRef.current
    if (!log || !list) return
    const observer = new ResizeObserver(() => {
      if (log.scrollHeight > log.clientHeight) log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' })
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [reduceMotion])

  function ask(id: string) {
    setAskedIds((ids) => (ids.includes(id) ? ids : [...ids, id]))
  }

  return (
    <div className={cn('flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-surface', className)}>
      <div className="flex items-center gap-2.5 border-b border-border-default px-4 py-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-accent bg-bg-accent-subtle">
          <img src={robot} alt="" width={20} height={20} />
        </span>
        <div className="flex flex-col gap-px">
          <p className="text-body-s-medium text-text-primary">{hero.chat.title}</p>
          <p className="flex items-center gap-1.5 text-caption text-text-secondary">
            <img src={onlineDot} alt="" width={6} height={6} />
            {hero.chat.status}
          </p>
        </div>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-label={hero.chat.messagesLabel}
        tabIndex={0}
        className="bg-bg-inset px-4 py-5 lg:h-97 lg:overflow-y-auto"
      >
        <ul ref={listRef} className="flex flex-col gap-3">
          <Appear delay={reduceMotion ? 0 : entryDelays.chatWelcome}>
            <ChatBubble tone="incoming" message={hero.chat.welcome} className="w-full lg:w-105" />
          </Appear>

          {conversation.map((id, index) => {
            // A question shows once the ones before it are answered.
            if (index > shownAnswers) return null
            const exchange = exchangesById.get(id)
            if (!exchange) return null
            const answered = index < shownAnswers
            return (
              <Fragment key={id}>
                <Appear className="items-end">
                  <ChatBubble tone="outgoing" message={exchange.question} />
                </Appear>
                {answered ? (
                  <Appear key="answer" className="items-start gap-2">
                    <ChatBubble tone="incoming" message={exchange.answer} tool={exchange.tool} className="w-full lg:w-105" />
                    <AnswerExtras extras={exchange.extras} delay={reduceMotion ? 0 : EXTRAS_DELAY_S} />
                  </Appear>
                ) : (
                  <Appear key="typing" delay={TYPING_DELAY_S} className="items-start">
                    <TypingIndicator />
                  </Appear>
                )}
              </Fragment>
            )
          })}
        </ul>
      </div>

      <ul aria-label={hero.chat.questionsLabel} className="flex flex-wrap gap-2 border-t border-border-default px-4 py-3">
        {suggestedExchanges.map((exchange) => (
          <li key={exchange.id}>
            <QuestionChip label={exchange.question} disabled={conversation.includes(exchange.id)} onClick={() => ask(exchange.id)} />
          </li>
        ))}
      </ul>

      {/* Looks like a text field, but the visitor only picks the questions above: hidden from assistive tech. */}
      <div aria-hidden="true" className="flex items-center gap-2 px-4 pb-3">
        <div className="flex h-11 min-w-0 flex-1 items-center overflow-hidden rounded-full border border-border-default bg-bg-page px-4">
          <span className="truncate text-body-s text-text-secondary">{hero.chat.inputPlaceholder}</span>
        </div>
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border-default bg-bg-raised text-body-m-medium text-text-secondary">
          ↑
        </div>
      </div>

      <p className="px-4 pb-3.5 text-caption text-text-secondary">{hero.chat.note}</p>
    </div>
  )
}
