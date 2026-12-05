import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type KanbanCardProps = Omit<ComponentProps<'div'>, 'children'> & {
  name: string
  detail: string
  /** Figma "Active": the card that is moving in the CRM funnel demo. */
  active?: boolean
}

export function KanbanCard({ name, detail, active = false, className, ...props }: KanbanCardProps) {
  return (
    <div
      className={cn(
        // Active border is 1.5px in Figma: 1px border plus a 0.5px ring, so the content does not shift between states.
        'flex w-full flex-col gap-0.5 rounded-md border bg-bg-raised p-2.5 break-words transition-colors duration-300',
        active ? 'border-bg-accent ring-[0.5px] ring-bg-accent' : 'border-border-default',
        className,
      )}
      {...props}
    >
      <p className="text-body-s text-text-primary">{name}</p>
      <p className="text-caption text-text-secondary">{detail}</p>
    </div>
  )
}
