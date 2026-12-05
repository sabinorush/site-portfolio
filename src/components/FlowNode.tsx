import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type FlowNodeType = 'default' | 'ai' | 'human'

export type FlowNodeProps = {
  title: ReactNode
  detail?: ReactNode
  /** default: a system step. ai: a decision made by the AI (accent). human: hand-off to a person (dashed border). */
  type?: FlowNodeType
  /** Text label above the title, e.g. "IA" or "Núcleo", so the AI step is not told apart by color alone. */
  badge?: ReactNode
  className?: string
}

const frame: Record<FlowNodeType, string> = {
  default: 'gap-1 border-solid border-border-default bg-bg-surface',
  human: 'gap-1 border-dashed border-border-default bg-bg-surface',
  ai: 'gap-1.5 border-solid border-border-accent bg-bg-accent-subtle',
}

// Step of a flow diagram (Figma "Flow Node" 3:13). Join steps with FlowConnector, or render them through FlowDiagram.
export function FlowNode({ title, detail, type = 'default', badge, className }: FlowNodeProps) {
  return (
    <div className={cn('flex flex-col items-start rounded-lg border p-4 break-words', frame[type], className)}>
      {badge != null && (
        <span className="rounded-sm bg-bg-accent px-1.75 py-px text-mono-s font-semibold text-text-on-accent">{badge}</span>
      )}
      <p className={cn('w-full text-body-s-medium', type === 'ai' ? 'text-text-accent' : 'text-text-primary')}>{title}</p>
      {detail != null && <p className="w-full text-mono-s text-text-secondary">{detail}</p>}
    </div>
  )
}
