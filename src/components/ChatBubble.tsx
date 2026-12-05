import type { ComponentProps } from 'react'
import { clsx } from 'clsx'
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
  message: string
  /** Mono line under the message, e.g. the tool the agent called. Shown for incoming and handoff. */
  tool?: string
  /** "digitando…" state: pass the label as `message`; the bubble is dimmed and pulses. */
  typing?: boolean
}

const toneClasses: Record<ChatBubbleTone, string> = {
  outgoing: 'self-end rounded-br-sm border-border-accent bg-bg-accent-subtle',
  incoming: 'self-start rounded-bl-sm border-border-default bg-bg-raised',
  handoff: 'self-start rounded-bl-sm border-border-default bg-bg-raised',
}

// Text-style utilities go through clsx, not cn: tailwind-merge would drop text-body-s/text-mono-s next to a text color.
export function ChatBubble({ tone, message, tool, typing = false, className, ...props }: ChatBubbleProps) {
  return (
    <div
      className={cn(
        'flex w-fit max-w-full flex-col gap-1 rounded-lg border px-3 py-2.25 break-words',
        toneClasses[tone],
        typing && 'opacity-60',
        className,
      )}
      {...props}
    >
      <p
        className={clsx('text-body-s text-text-primary', typing && 'animate-pulse motion-reduce:animate-none')}
        aria-live={typing ? 'polite' : undefined}
      >
        {message}
      </p>
      {tool && tone !== 'outgoing' && (
        <p className={clsx('text-mono-s', tone === 'handoff' ? 'text-text-warning' : 'text-text-accent')}>{tool}</p>
      )}
    </div>
  )
}
