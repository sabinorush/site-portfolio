import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type SolutionTabProps = Omit<ComponentProps<'button'>, 'children'> & {
  label: string
  /** Mono line with the flow, e.g. "formulário → CRM → agente". */
  chain: string
  selected?: boolean
}

/*
  Card that picks the solution a section shows (Figma "Solution Tab" 54:7, State=Default/Selected): name and flow,
  green border when selected. It is a tab of an ARIA tablist: only the selected tab is in the tab order, the list
  moves between tabs with the arrow keys.
*/
export function SolutionTab({ label, chain, selected = false, className, ...props }: SolutionTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={cn(
        // Selected border is 1.5px in Figma: 1px border plus a 0.5px ring, so the content does not shift between states.
        'flex cursor-pointer flex-col items-start gap-1 rounded-lg border px-3.5 py-3 text-left break-words transition-colors duration-200',
        selected
          ? 'border-bg-accent bg-bg-raised ring-[0.5px] ring-bg-accent'
          : 'border-border-default bg-bg-surface hover:border-border-strong hover:bg-bg-raised',
        className,
      )}
      {...props}
    >
      <span className="block w-full text-body-s-medium text-text-primary">{label}</span>
      <span className={cn('block w-full text-mono-s', selected ? 'text-text-accent' : 'text-text-secondary')}>{chain}</span>
    </button>
  )
}
