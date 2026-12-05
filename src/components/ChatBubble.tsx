import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/*
  Tone is named by look, not by who speaks, because the demos swap roles:
  - outgoing -> Figma "Visitor": green bubble, aligned right (the site visitor in the chat demo; the clinic's AI agent in the WhatsApp demo).
  - incoming -> Figma "Agent": neutral bubble, aligned left (the site's agent in the chat demo; the clinic's customer in the WhatsApp demo).
  - handoff  -> Figma "Agent Handoff": neutral bubble whose tool line is yellow (the conversation goes to a person).
*/
export type ChatBubbleTone = 'outgoing' | 'incoming' | 'handoff'

export type ChatBubbleProps = Omit<ComponentProps<'div'>, 'children'> & {
  tone: ChatBubbleTone
  message: ReactNode
  /** Mono line under the message, e.g. the tool the agent called. Shown for incoming and handoff. */
  tool?: string
  /** "digitando…" state: pass the label as `message`; the bubble is dimmed and pulses. */
  typing?: boolean
  /** Whether the typing state is announced to screen readers. Turn off where the surrounding transcript already is. */
  announceTyping?: boolean
}

// Figma corners: 12px, with a 4px corner on the speaker's side.
const toneClasses: Record<ChatBubbleTone, string> = {
  outgoing: 'self-end rounded-br-[4px] border-border-accent bg-bg-accent-subtle',
  incoming: 'self-start rounded-bl-[4px] border-border-default bg-bg-raised',
  handoff: 'self-start rounded-bl-[4px] border-border-default bg-bg-raised',
}

export function ChatBubble({
  tone,
  message,
  tool,
  typing = false,
  announceTyping = true,
  className,
  ...props
}: ChatBubbleProps) {
  return (
    <div
      className={cn(
        'flex w-fit max-w-full flex-col gap-1 rounded-[12px] border px-3 py-2.25 break-words',
        toneClasses[tone],
        typing && 'opacity-60',
        className,
      )}
      {...props}
    >
      <p
        className={cn('text-body-s text-text-primary', typing && 'animate-pulse motion-reduce:animate-none')}
        aria-live={typing && announceTyping ? 'polite' : undefined}
      >
        {message}
      </p>
      {tool && tone !== 'outgoing' && (
        <p className={cn('text-mono-s', tone === 'handoff' ? 'text-text-warning' : 'text-text-accent')}>{tool}</p>
      )}
    </div>
  )
}
