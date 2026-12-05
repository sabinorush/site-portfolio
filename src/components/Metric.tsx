import { cn } from '@/lib/utils'

export type MetricProps = {
  label: string
  value: string
  hint?: string
  className?: string
}

// Figma "Metric" (6:29): label, big value and an optional hint (e.g. the alert threshold).
export function Metric({ label, value, hint, className }: MetricProps) {
  return (
    <div className={cn('flex flex-col gap-0.5 px-4 py-3.5', className)}>
      <p className="text-caption text-text-secondary">{label}</p>
      <p className="text-metric text-text-primary">{value}</p>
      {hint ? <p className="text-caption text-text-secondary">{hint}</p> : null}
    </div>
  )
}
