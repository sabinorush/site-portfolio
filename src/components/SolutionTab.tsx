import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type SolutionTabProps = Omit<ComponentProps<'button'>, 'children'> & {
  label: string
  selected?: boolean
}

/*
  Pill that picks the solution a section shows (Figma "Solution Tab" 54:7, State=Default/Selected). It is a tab of
  an ARIA tablist: only the selected tab is in the tab order, the list moves between tabs with the arrow keys.
*/
export function SolutionTab({ label, selected = false, className, ...props }: SolutionTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={cn(
        'cursor-pointer rounded-full border px-3.5 py-2 text-body-s-medium whitespace-nowrap transition-colors duration-200',
        selected
          ? 'border-bg-inverse bg-bg-inverse text-text-inverse'
          : 'border-border-strong text-text-secondary hover:text-text-primary',
        className,
      )}
      {...props}
    >
      {label}
    </button>
  )
}
