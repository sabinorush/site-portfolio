import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type QuestionChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  label: string
}

// Figma "Question Chip" (2:18): suggested question in the agent chat. Disabled once clicked.
export function QuestionChip({ label, className, type = 'button', ...rest }: QuestionChipProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border-strong bg-bg-page px-4 text-body-s-medium text-text-primary transition-colors hover:border-border-accent hover:bg-bg-raised disabled:pointer-events-none disabled:opacity-45',
        className,
      )}
      {...rest}
    >
      {label}
    </button>
  )
}
