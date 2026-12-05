import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type DecisionItemProps = {
  point: ReactNode
  reason: ReactNode
  /** Render as an <li> when placed in a list. */
  as?: 'div' | 'li'
  className?: string
}

// Item of a list of decisions or benefits: statement + reason (Figma "Decision Item" 3:28).
export function DecisionItem({ point, reason, as: Tag = 'div', className }: DecisionItemProps) {
  return (
    <Tag className={cn('flex items-start gap-3', className)}>
      <span aria-hidden="true" className="flex shrink-0 pt-2">
        <span className="size-1.75 rounded-[2px] bg-bg-accent" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 break-words">
        <p className="text-body-s-medium text-text-primary">{point}</p>
        <p className="text-body-s text-text-secondary">{reason}</p>
      </div>
    </Tag>
  )
}
