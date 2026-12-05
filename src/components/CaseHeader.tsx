import { cn } from '@/lib/utils'

export type CaseHeaderProps = {
  title: string
  challenge: string
  challengeLabel?: string
  /** Id of the heading, for aria-labelledby. The heading can then also take focus from script (tabIndex -1). */
  headingId?: string
  /** h3 when the case sits under a section title of its own: one step smaller (Figma 54:8 desktop, 54:148 mobile). */
  titleAs?: 'h2' | 'h3'
  className?: string
}

// Opening of a case study (Figma 33:4 desktop, 11:154 mobile): title, then "O desafio" and its text.
// Mobile stacks them 14px apart; desktop puts them side by side in two equal columns, 48px apart.
export function CaseHeader({
  title,
  challenge,
  challengeLabel = 'O desafio',
  headingId,
  titleAs: Title = 'h2',
  className,
}: CaseHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3.5 lg:flex-row lg:items-start lg:gap-12', className)}>
      <Title
        id={headingId}
        tabIndex={headingId ? -1 : undefined}
        className={cn(
          'text-text-primary outline-none lg:flex-1',
          Title === 'h2' ? 'text-display-h2-mobile lg:text-display-h2' : 'text-heading-h3 lg:text-display-h2-mobile',
        )}
      >
        {title}
      </Title>
      <div className="flex flex-col gap-1.5 lg:flex-1">
        <p className="text-body-s text-text-secondary">{challengeLabel}</p>
        <p className="text-body-l text-text-primary">{challenge}</p>
      </div>
    </div>
  )
}
