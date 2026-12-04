import { useEffect, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { Check, Flame, MessageCircle } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { crmFunnel as crm } from '../data/content'

const STEP_MS = 1900
const RESTART_MS = 3500

export function CrmDemo() {
  const { t, l } = useLang()
  const reduceMotion = useReducedMotion()
  const last = crm.events.length - 1
  const [step, setStep] = useState(reduceMotion ? last : 0)

  useEffect(() => {
    if (reduceMotion) return
    const timer = setTimeout(() => setStep(step >= last ? 0 : step + 1), step >= last ? RESTART_MS : STEP_MS)
    return () => clearTimeout(timer)
  }, [step, last, reduceMotion])

  const leadStage = crm.events[step].stage
  const recentEvents = crm.events.slice(0, step + 1).slice(-3).reverse()

  return (
    <figure className="w-full max-w-md rounded-2xl border border-border/60 bg-card/80 shadow-2xl shadow-emerald-500/10">
      <div className="border-b border-border/60 px-4 py-3">
        <p className="text-sm font-semibold text-foreground">{crm.business}</p>
        <p className="text-xs text-emerald-400">{t('Funil de vendas no CRM', 'Sales pipeline in the CRM')}</p>
      </div>

      <div className="flex min-h-80 flex-col gap-4 px-4 py-4">
        <LayoutGroup>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {crm.stages.map((stage, index) => (
              <div key={stage.pt} className="min-h-40 rounded-lg bg-secondary/50 p-1.5 sm:p-2">
                <p className="mb-2 text-[10px] font-semibold uppercase leading-tight text-muted-foreground sm:text-[11px] sm:tracking-wider">
                  {l(stage)}
                </p>
                <div className="flex flex-col gap-1.5">
                  {leadStage === index && (
                    <motion.div
                      layoutId="crm-lead"
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className="rounded-md border border-emerald-500/60 bg-emerald-500/15 p-2 shadow-lg shadow-emerald-500/10"
                    >
                      <p className="text-xs font-semibold leading-tight text-foreground">{crm.lead.name}</p>
                      <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">
                        {l(crm.lead.detail)}
                      </p>
                      {index > 0 && (
                        <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-400">
                          <Flame className="h-3 w-3" />
                          {t('Quente', 'Hot')}
                        </span>
                      )}
                    </motion.div>
                  )}
                  {crm.others
                    .filter(card => card.stage === index)
                    .map(card => (
                      <motion.div
                        layout
                        key={card.name}
                        className="rounded-md border border-border/60 bg-card/60 p-1.5 text-xs leading-tight text-muted-foreground sm:p-2"
                      >
                        {card.name}
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </LayoutGroup>

        <ul className="mt-auto space-y-1.5" aria-live="polite">
          {recentEvents.map((event, i) => (
            <motion.li
              key={event.text.pt}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: i === 0 ? 1 : 0.55, y: 0 }}
              className="flex items-start gap-2 text-xs text-foreground"
            >
              {i === 0 ? (
                <MessageCircle className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-400" />
              ) : (
                <Check className="mt-px h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              )}
              {l(event.text)}
            </motion.li>
          ))}
        </ul>
      </div>

      <figcaption className="border-t border-border/60 px-4 py-2 text-center text-xs text-muted-foreground">
        {t('Exemplo de integração entre WhatsApp, agente de IA e CRM', 'Example of WhatsApp, AI agent and CRM working together')}
      </figcaption>
    </figure>
  )
}
