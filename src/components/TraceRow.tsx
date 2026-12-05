import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

// Figma "State": Tool = an ordinary tool call (green name), Handoff = the call that passes the conversation to a person (yellow name).
export type TraceRowTone = 'tool' | 'handoff'

export type TraceRowProps = Omit<ComponentProps<'div'>, 'children'> & {
  time: string
  /** Tool name, colored by tone, e.g. "consultar_agenda". */
  call: string
  /** Rest of the call line after the name, e.g. "(sáb, manhã) → 9h, 10h30". */
  args?: string
  note?: string
  tone?: TraceRowTone
  /** Older rows are dimmed while the newest stay lit during the trace animation. */
  dimmed?: boolean
}

export function TraceRow({ time, call, args, note, tone = 'tool', dimmed = false, className, ...props }: TraceRowProps) {
  return (
    <div
      className={cn(
        'flex w-full items-start gap-4 px-4 py-2.5 transition-opacity duration-500',
        dimmed && 'opacity-40',
        className,
      )}
      {...props}
    >
      <p className="shrink-0 text-mono-s whitespace-nowrap text-text-secondary">{time}</p>
      <div className="flex min-w-0 flex-1 flex-col gap-1 break-words">
        <p className="text-mono-m text-text-primary">
          <span className={tone === 'handoff' ? 'text-text-warning' : 'text-text-accent'}>{call}</span>
          {/* Call and args have no space between them: on narrow screens break here before breaking inside a word. */}
          <wbr />
          {args}
        </p>
        {note && <p className="text-body-s text-text-secondary">{note}</p>}
      </div>
    </div>
  )
}
