import { cn } from '@/lib/utils'

export type PanelHeaderProps = {
  title: string
  meta?: string
  // Heading level of the title inside the page outline; "p" when the panel title is not a heading.
  titleAs?: 'h3' | 'h4' | 'p'
  className?: string
}

// Figma "Panel Header" (6:26): the title fills the free space and wraps, the meta hugs its text.
export function PanelHeader({ title, meta, titleAs: Title = 'h3', className }: PanelHeaderProps) {
  return (
    <div className={cn('flex w-full items-center justify-between gap-3 border-b border-border-default px-4 py-3', className)}>
      <Title className="min-w-0 flex-1 text-body-s-medium text-text-primary">{title}</Title>
      {meta ? <p className="shrink-0 whitespace-nowrap text-caption text-text-secondary">{meta}</p> : null}
    </div>
  )
}
