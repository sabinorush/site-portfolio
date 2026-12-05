import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export type TelegramAlertTone = 'danger' | 'warning' | 'resolved'

export type TelegramAlertProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Only the side bar color changes: the message text itself must say the state (Alerta, Resolvido). */
  tone: TelegramAlertTone
  bot: string
  message: string
  time: string
}

const barClasses: Record<TelegramAlertTone, string> = {
  danger: 'bg-border-danger',
  warning: 'bg-bg-warning',
  resolved: 'bg-bg-accent',
}

export function TelegramAlert({ tone, bot, message, time, className, ...props }: TelegramAlertProps) {
  return (
    <div
      className={cn('flex w-full overflow-hidden rounded-md border border-border-default bg-bg-raised', className)}
      {...props}
    >
      <div className={cn('w-0.75 shrink-0', barClasses[tone])} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 px-3 py-2.5 break-words">
        <p className="text-caption text-text-info">{bot}</p>
        <p className="text-body-s text-text-primary">{message}</p>
        <p className="text-right text-mono-s text-text-secondary">{time}</p>
      </div>
    </div>
  )
}
