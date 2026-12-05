import { ChatBubble } from '@/components/ChatBubble'
import type { AgentExchange } from '@/data/hero'
import { cn } from '@/lib/utils'
import { RichText } from '../page/RichText'

// Agent bubbles are 360px wide on desktop and fill the row on mobile (Figma 7:35 / 11:21).
const widthClasses = 'w-full lg:w-90'

// The agent's answer with the tool it called. ChatBubble takes plain text only, so an answer with links
// is drawn here with the same classes as ChatBubble's "incoming" tone.
export function AgentAnswer({ exchange }: { exchange: AgentExchange }) {
  const { answer, tool } = exchange
  if (answer.every((part) => typeof part === 'string')) {
    return <ChatBubble tone="incoming" message={answer.join('')} tool={tool} className={widthClasses} />
  }
  return (
    <div
      className={cn(
        'flex max-w-full flex-col gap-1 rounded-lg rounded-bl-sm border border-border-default bg-bg-raised px-3 py-2.25 break-words',
        widthClasses,
      )}
    >
      <p className="text-body-s text-text-primary">
        <RichText parts={answer} linkClassName="underline decoration-border-strong underline-offset-2 hover:decoration-current" />
      </p>
      <p className="text-mono-s text-text-accent">{tool}</p>
    </div>
  )
}
