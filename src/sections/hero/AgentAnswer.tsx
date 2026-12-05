import { ChatBubble } from '@/components/ChatBubble'
import type { AgentExchange } from '@/data/hero'
import { RichText } from '../page/RichText'

// The agent's answer with the tool it called. Agent bubbles are 360px wide on desktop and fill the row on mobile (Figma 7:35 / 11:21).
export function AgentAnswer({ exchange }: { exchange: AgentExchange }) {
  return (
    <ChatBubble
      tone="incoming"
      message={
        <RichText
          parts={exchange.answer}
          place="agente"
          linkClassName="underline decoration-border-strong underline-offset-2 hover:decoration-current"
        />
      }
      tool={exchange.tool}
      className="w-full lg:w-90"
    />
  )
}
