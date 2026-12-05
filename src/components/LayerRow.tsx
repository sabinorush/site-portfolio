import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type LayerRowProps = {
  layer: ReactNode
  description: ReactNode
  tools: ReactNode
  as?: 'div' | 'li'
  className?: string
}

// Architecture layer with its name beside the description and tools (Figma "Layer Row" 3:37).
export function LayerRow({ layer, description, tools, as: Tag = 'div', className }: LayerRowProps) {
  return (
    <Tag className={cn('flex items-start gap-4 px-4 py-3 break-words', className)}>
      <p className="w-37.5 shrink-0 text-body-s-medium text-text-accent">{layer}</p>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body-s text-text-secondary">{description}</p>
        <p className="text-mono-s text-text-primary">{tools}</p>
      </div>
    </Tag>
  )
}
