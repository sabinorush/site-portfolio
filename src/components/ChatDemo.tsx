import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Bot, CheckCheck } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import type { ChatScript } from '../data/content'

const STEP_MS = 1700
const RESTART_MS = 5000

export function ChatDemo({ script }: { script: ChatScript }) {
  const { l } = useLang()
  const { messages } = script
  const reduceMotion = useReducedMotion()
  const [shown, setShown] = useState(reduceMotion ? messages.length : 0)

  useEffect(() => {
    if (reduceMotion) return
    const done = shown >= messages.length
    const timer = setTimeout(() => setShown(done ? 0 : shown + 1), done ? RESTART_MS : STEP_MS)
    return () => clearTimeout(timer)
  }, [shown, reduceMotion, messages.length])

  const agentTyping = !reduceMotion && messages[shown]?.from === 'agent'

  return (
    <figure className="w-full max-w-sm rounded-2xl border border-border/60 bg-card/80 shadow-2xl shadow-emerald-500/10 backdrop-blur">
      <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15">
          <Bot className="h-5 w-5 text-emerald-400" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-foreground">{script.business}</p>
          <p className="text-xs text-emerald-400">{l(script.status)}</p>
        </div>
      </div>

      <div
        className="flex h-80 flex-col justify-end gap-2 overflow-hidden px-4 py-4 [mask-image:linear-gradient(to_bottom,transparent,black_2.5rem)]"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {messages.slice(0, shown).map((msg, i) => (
            <motion.div
              key={`${i}-${msg.from}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={
                msg.from === 'client'
                  ? 'ml-auto max-w-[80%] shrink-0 rounded-2xl rounded-br-sm bg-emerald-600 px-3 py-2 text-sm text-white'
                  : 'mr-auto max-w-[80%] shrink-0 rounded-2xl rounded-bl-sm bg-secondary px-3 py-2 text-sm text-foreground'
              }
            >
              {l(msg.text)}
              {msg.from === 'client' && (
                <CheckCheck className="ml-1 inline h-3.5 w-3.5 align-[-2px] text-white/70" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {agentTyping && (
          <div className="mr-auto flex shrink-0 gap-1 rounded-2xl rounded-bl-sm bg-secondary px-3 py-3">
            {[0, 1, 2].map(dot => (
              <span
                key={dot}
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
                style={{ animationDelay: `${dot * 150}ms` }}
              />
            ))}
          </div>
        )}
      </div>

      <figcaption className="border-t border-border/60 px-4 py-2 text-center text-xs text-muted-foreground">
        {l(script.caption)}
      </figcaption>
    </figure>
  )
}
