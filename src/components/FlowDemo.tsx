import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, FileSpreadsheet, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLang } from '../context/LanguageContext'
import { deliveryFlow as flow } from '../data/content'

const STEP_MS = 1400
const RESTART_MS = 3500
const ROW_STEP = 2 // a linha nova aparece quando o pedido entra na planilha

export function FlowDemo() {
  const { t, l } = useLang()
  const reduceMotion = useReducedMotion()
  const total = flow.steps.length
  const [done, setDone] = useState(reduceMotion ? total : 0)

  useEffect(() => {
    if (reduceMotion) return
    const finished = done >= total
    const timer = setTimeout(() => setDone(finished ? 0 : done + 1), finished ? RESTART_MS : STEP_MS)
    return () => clearTimeout(timer)
  }, [done, reduceMotion, total])

  const newOrder = flow.orders[flow.orders.length - 1]
  const previous = flow.orders.slice(0, -1)
  const newOrderStatus =
    done >= total
      ? t('Saiu p/ entrega', 'Out for delivery')
      : done > ROW_STEP + 1
        ? t('Separando', 'Picking')
        : t('Novo', 'New')

  return (
    <figure className="w-full max-w-sm rounded-2xl border border-border/60 bg-card/80 shadow-2xl shadow-emerald-500/10">
      <div className="border-b border-border/60 px-4 py-3">
        <p className="text-sm font-semibold text-foreground">{flow.business}</p>
        <p className="text-xs text-emerald-400">{t('Automação de pedidos', 'Order automation')}</p>
      </div>

      <div className="flex min-h-80 flex-col gap-4 px-4 py-4">
        <ol className="space-y-2">
          {flow.steps.map((step, i) => {
            const state = i < done ? 'done' : i === done ? 'active' : 'todo'
            return (
              <li key={step.pt} className="flex items-center gap-2.5 text-xs">
                <span
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                    state === 'done' && 'border-emerald-500 bg-emerald-500 text-[#0B0F0E]',
                    state === 'active' && 'border-emerald-400 text-emerald-400',
                    state === 'todo' && 'border-border text-transparent',
                  )}
                >
                  {state === 'done' && <Check className="h-3 w-3" strokeWidth={3} />}
                  {state === 'active' && <Loader2 className="h-3 w-3 animate-spin" />}
                </span>
                <span className={state === 'todo' ? 'text-muted-foreground/60' : 'text-foreground'}>{l(step)}</span>
              </li>
            )
          })}
        </ol>

        <div className="mt-auto overflow-hidden rounded-lg border border-border/60 text-xs">
          <div className="flex items-center gap-1.5 border-b border-border/60 bg-secondary/60 px-3 py-1.5 font-medium text-muted-foreground">
            <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
            {t('pedidos.xlsx', 'orders.xlsx')}
          </div>
          <table className="w-full whitespace-nowrap">
            <tbody>
              {previous.map(order => (
                <tr key={order.id} className="border-b border-border/40 text-muted-foreground">
                  <td className="px-2 py-1.5 sm:px-3">{order.id}</td>
                  <td className="px-2 py-1.5 sm:px-3">{order.customer}</td>
                  <td className="px-2 py-1.5 sm:px-3 text-right">{l(order.total)}</td>
                  <td className="px-2 py-1.5 sm:px-3 text-right">{t('Entregue', 'Delivered')}</td>
                </tr>
              ))}
              <AnimatePresence>
                {done > ROW_STEP && (
                  <motion.tr
                    key={newOrder.id}
                    initial={{ opacity: 0, backgroundColor: 'rgba(16,185,129,0.35)' }}
                    animate={{ opacity: 1, backgroundColor: 'rgba(16,185,129,0.08)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-foreground"
                  >
                    <td className="px-2 py-1.5 sm:px-3 font-semibold">{newOrder.id}</td>
                    <td className="px-2 py-1.5 sm:px-3">{newOrder.customer}</td>
                    <td className="px-2 py-1.5 sm:px-3 text-right">{l(newOrder.total)}</td>
                    <td className="px-2 py-1.5 sm:px-3 text-right text-emerald-400">{newOrderStatus}</td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <figcaption className="border-t border-border/60 px-4 py-2 text-center text-xs text-muted-foreground">
        {t('Exemplo de automação para delivery', 'Example automation for a delivery business')}
      </figcaption>
    </figure>
  )
}
