import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type LifecyclePhaseProps = {
  number: ReactNode
  title: ReactNode
  body: ReactNode
  /** Grey lead-in of the deliverable line, e.g. "Entrega:". */
  deliverableLabel: ReactNode
  deliverable: ReactNode
  /** Heading level of the title (default h3). */
  titleAs?: 'h2' | 'h3' | 'h4'
  as?: 'div' | 'li' | 'article'
  className?: string
}

// Phase of the engineering cycle (Figma "Lifecycle Phase" 6:52).
export function LifecyclePhase({
  number,
  title,
  body,
  deliverableLabel,
  deliverable,
  titleAs: Title = 'h3',
  as: Tag = 'div',
  className,
}: LifecyclePhaseProps) {
  return (
    <Tag className={cn('flex flex-col gap-2 rounded-lg border border-border-default bg-bg-surface p-5 break-words', className)}>
      <div className="flex items-center gap-2.5">
        <span className="flex size-6.5 shrink-0 items-center justify-center rounded-full border border-border-accent bg-bg-accent-subtle text-mono-s font-semibold text-text-accent">
          {number}
        </span>
        <Title className="text-heading-h3 text-text-primary">{title}</Title>
      </div>
      <p className="text-body-s text-text-secondary">{body}</p>
      <p className="text-body-s text-text-primary">
        <span className="text-text-secondary">{deliverableLabel}</span> {deliverable}
      </p>
    </Tag>
  )
}
