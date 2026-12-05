import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type LogRowProps = Omit<ComponentProps<'div'>, 'children'> & {
  time: string
  text: string
}

// Event log line: fixed time column, text wraps beside it.
export function LogRow({ time, text, className, ...props }: LogRowProps) {
  return (
    <div className={cn('flex w-full items-start gap-3', className)} {...props}>
      <p className="shrink-0 text-mono-s whitespace-nowrap text-text-secondary">{time}</p>
      <p className="min-w-0 flex-1 text-body-s break-words text-text-primary">{text}</p>
    </div>
  )
}
