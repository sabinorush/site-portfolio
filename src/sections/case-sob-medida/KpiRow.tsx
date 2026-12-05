import { Metric } from '@/components/Metric'

export type Kpi = { label: string; value: string }

// Bottom row of the product panel (Figma "KPIs" 9:278): three values side by side from lg, stacked below.
export function KpiRow({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="flex flex-col border-t border-border-default lg:flex-row">
      {kpis.map((kpi) => (
        <Metric key={kpi.label} label={kpi.label} value={kpi.value} className="lg:min-w-0 lg:flex-1" />
      ))}
    </div>
  )
}
