import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { LayerCell, type LayerCellProps } from './LayerCell'

export type LayerGridProps = {
  layers: Omit<LayerCellProps, 'as'>[]
  /** Cells per row from lg up (default 4). Below lg every cell takes a full row. */
  columns?: number
  className?: string
}

/*
  Body of the "Arquitetura em camadas" panel. Below lg: one column with a divider above every cell but the first.
  From lg: `columns` equal cells per row, vertical dividers between them and a divider between rows (4x2 case).
*/
export function LayerGrid({ layers, columns = 4, className }: LayerGridProps) {
  return (
    <ul
      style={{ '--layer-columns': columns } as CSSProperties}
      className={cn('grid grid-cols-1 lg:grid-cols-[repeat(var(--layer-columns),minmax(0,1fr))]', className)}
    >
      {layers.map((layer, i) => (
        <LayerCell
          key={i}
          as="li"
          {...layer}
          className={cn(
            'border-border-default lg:border-t-0',
            i > 0 && 'border-t',
            i % columns !== 0 && 'lg:border-l',
            i >= columns && 'lg:border-t',
            layer.className,
          )}
        />
      ))}
    </ul>
  )
}
