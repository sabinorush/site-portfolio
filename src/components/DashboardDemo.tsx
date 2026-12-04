import { motion, useReducedMotion } from 'motion/react'
import { AlertTriangle, Trophy } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { salesDashboard as data } from '../data/content'

const CHART_HEIGHT = 112

export function DashboardDemo() {
  const { lang, t, l } = useLang()
  const reduceMotion = useReducedMotion()

  const money = (thousands: number) => (lang === 'pt' ? `R$ ${thousands} mil` : `$${thousands}k`)
  const current = data.months[data.months.length - 1]
  const previous = data.months[data.months.length - 2]
  const growth = Math.round(((current.value - previous.value) / previous.value) * 100)
  const ticket = Math.round((current.value * 1000) / data.orders)
  const max = Math.max(...data.months.map(m => m.value))

  const kpis = [
    { label: t('Faturamento', 'Revenue'), value: money(current.value), note: `+${growth}% ${t('vs. mês anterior', 'vs. last month')}` },
    { label: t('Pedidos', 'Orders'), value: data.orders.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US') },
    { label: t('Ticket médio', 'Average ticket'), value: lang === 'pt' ? `R$ ${ticket}` : `$${ticket}` },
  ]

  return (
    <figure className="w-full max-w-md rounded-2xl border border-border/60 bg-card/80 shadow-2xl shadow-emerald-500/10">
      <div className="border-b border-border/60 px-4 py-3">
        <p className="text-sm font-semibold text-foreground">{data.business}</p>
        <p className="text-xs text-emerald-400">{t('Painel comercial', 'Sales dashboard')}</p>
      </div>

      <div className="flex min-h-80 flex-col gap-4 px-4 py-4">
        <div className="grid grid-cols-3 gap-2">
          {kpis.map(kpi => (
            <div key={kpi.label} className="rounded-lg bg-secondary/50 p-2 sm:p-2.5">
              <p className="text-[10px] uppercase leading-tight text-muted-foreground sm:tracking-wider">{kpi.label}</p>
              <p className="mt-1 text-xs font-bold text-foreground sm:text-sm">{kpi.value}</p>
              {kpi.note && <p className="mt-0.5 text-[10px] text-muted-foreground">{kpi.note}</p>}
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-semibold text-foreground">
            {t('Faturamento mensal', 'Monthly revenue')}
          </p>
          <div className="mt-3 flex items-end gap-[2px]" style={{ height: CHART_HEIGHT }} role="list">
            {data.months.map((month, i) => {
              const isCurrent = month === current
              const height = (month.value / max) * (CHART_HEIGHT - 18)
              return (
                <div
                  key={month.label.pt}
                  role="listitem"
                  aria-label={`${l(month.label)}: ${money(month.value)}`}
                  className="group relative flex flex-1 flex-col items-center justify-end"
                  style={{ height: CHART_HEIGHT }}
                >
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap rounded bg-popover px-1.5 py-0.5 text-[10px] text-foreground shadow ${
                      isCurrent ? '' : 'opacity-0 transition-opacity group-hover:opacity-100'
                    }`}
                    style={{ bottom: height + 4 }}
                  >
                    {money(month.value)}
                  </span>
                  <motion.div
                    initial={reduceMotion ? false : { height: 0 }}
                    animate={{ height }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
                    className={`w-full max-w-7 rounded-t-[4px] ${isCurrent ? 'bg-emerald-500' : 'bg-emerald-500/40 group-hover:bg-emerald-500/60'}`}
                  />
                </div>
              )
            })}
          </div>
          <div className="mt-1.5 flex gap-[2px] border-t border-border/60 pt-1.5">
            {data.months.map(month => (
              <span key={month.label.pt} className="flex-1 text-center text-[10px] text-muted-foreground">
                {l(month.label)}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto space-y-1.5 text-xs">
          <p className="flex items-center gap-2 text-foreground">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>
              <span className="font-semibold">{t('Atenção', 'Warning')}:</span>{' '}
              {t(
                `${data.inactiveClients} clientes sem comprar há 30+ dias`,
                `${data.inactiveClients} customers inactive for 30+ days`,
              )}
            </span>
          </p>
          <p className="flex items-center gap-2 text-foreground">
            <Trophy className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span>
              {t('Maior cliente do mês', 'Top customer this month')}: {data.topClient.name} ·{' '}
              <span className="whitespace-nowrap">{money(data.topClient.value)}</span>
            </span>
          </p>
        </div>
      </div>

      <figcaption className="border-t border-border/60 px-4 py-2 text-center text-xs text-muted-foreground">
        {t('Exemplo de painel comercial · dados fictícios', 'Example sales dashboard · fictional data')}
      </figcaption>
    </figure>
  )
}
