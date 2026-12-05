import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { PanelHeader, type PanelHeaderProps } from './PanelHeader'

export type PanelProps = {
  title: string
  meta?: string
  titleAs?: PanelHeaderProps['titleAs']
  children: ReactNode
  className?: string
}

// Bordered box of the case studies: a PanelHeader on top and free content below (reference: Figma 33:67).
export function Panel({ title, meta, titleAs, children, className }: PanelProps) {
  return (
    <section
      className={cn('flex flex-col overflow-hidden rounded-lg border border-border-default bg-bg-surface', className)}
    >
      <PanelHeader title={title} meta={meta} titleAs={titleAs} />
      {children}
    </section>
  )
}
