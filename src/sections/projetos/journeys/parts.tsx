import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Pieces the case screens share (Figma "Case Screen/*"): the bottom action, chips, form fields and chats.

// "Ação": the full-width button at the bottom of a screen. `className` sets its background.
export function ScreenButton({ label, className }: { label: string; className: string }) {
  return (
    <div className="w-full shrink-0 px-3.5 pb-4">
      <p className={cn('w-full rounded-[12px] py-3 text-center text-[13px]/[1.3] font-medium whitespace-nowrap text-(--phone-card)', className)}>
        {label}
      </p>
    </div>
  )
}

// "Chip": a pill option. `className` overrides the white, unselected look.
export function Chip({ label, className }: { label: string; className?: string }) {
  return (
    <p
      className={cn(
        'shrink-0 rounded-[14px] border border-(--phone-line) bg-(--phone-card) px-2.5 py-[5px] text-[11px]/[1.3] font-medium whitespace-nowrap text-(--phone-ink)',
        className,
      )}
    >
      {label}
    </p>
  )
}

// "Campo": a label over a filled-in input. `line` is the input's border color class.
export function Field({ label, line, children, className }: { label: string; line: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex w-full flex-col gap-1">
      <p className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">{label}</p>
      <div className={cn('flex w-full items-center rounded-[10px] border bg-(--phone-card) px-2.5 py-2 text-[12px]/[1.3] text-(--phone-ink)', line, className)}>
        {children}
      </div>
    </div>
  )
}

type ChatHeaderProps = { initials: string; avatar: string; name: string; status: string; className?: string }

// "Cabeçalho" of a chat: back arrow, avatar with initials, name and status.
export function ChatHeader({ initials, avatar, name, status, className }: ChatHeaderProps) {
  return (
    <div className={cn('flex w-full shrink-0 items-center gap-2 bg-(--phone-card) px-3 pt-1.5 pb-2', className)}>
      <p className="text-[14px]/[1.3] text-(--phone-muted)">‹</p>
      <p className={cn('flex size-7 shrink-0 items-center justify-center rounded-[14px] text-[10px]/[1.3] font-semibold text-(--phone-card)', avatar)}>
        {initials}
      </p>
      <div className="flex flex-col leading-[1.3] whitespace-nowrap">
        <p className="text-[12px] font-medium text-(--phone-ink)">{name}</p>
        <p className="text-[10px] text-(--phone-muted)">{status}</p>
      </div>
    </div>
  )
}

// "Digitar": the message field and the round send button (an asset, colored per app).
export function ChatInput({ send }: { send: string }) {
  return (
    <div className="flex w-full shrink-0 items-center gap-2 px-2.5 pt-2 pb-4">
      <p className="min-w-0 flex-1 rounded-[18px] bg-(--phone-card) px-3 py-2 text-[11px]/[1.3] whitespace-nowrap text-(--phone-faint)">Mensagem</p>
      <img src={send} alt="" width={30} height={30} className="size-[30px] shrink-0" />
    </div>
  )
}

// "Balão": a chat bubble. `className` sets its background, border and width.
export function Bubble({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-[3px] rounded-[12px] bg-(--phone-card) px-[9px] py-1.5 text-[11px]/[1.3] text-(--phone-ink)', className)}>
      {children}
    </div>
  )
}
