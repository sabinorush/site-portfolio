import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type LayerCellProps = {
  layer: ReactNode
  description: ReactNode
  tools: ReactNode
  as?: 'div' | 'li'
  className?: string
}

// Architecture layer stacked as name, description and tools, for grids (Figma "Layer Cell" 17:9).
export function LayerCell({ layer, description, tools, as: Tag = 'div', className }: LayerCellProps) {
  return (
    <Tag className={cn('flex flex-col items-start gap-2 p-4 break-words', className)}>
      <p className="w-full text-body-s-medium text-text-accent">{layer}</p>
      <p className="w-full text-body-s text-text-secondary">{description}</p>
      <p className="w-full text-mono-s text-text-primary">{tools}</p>
    </Tag>
  )
}
