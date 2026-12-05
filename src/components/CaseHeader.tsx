import { cn } from '@/lib/utils'

export type CaseHeaderProps = {
  title: string
  challenge: string
  challengeLabel?: string
  className?: string
}

// Opening of a case study (Figma 33:4 desktop, 11:154 mobile): title, then "O desafio" and its text.
// Mobile stacks them 14px apart; desktop puts them side by side in two equal columns, 48px apart.
export function CaseHeader({ title, challenge, challengeLabel = 'O desafio', className }: CaseHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3.5 lg:flex-row lg:items-start lg:gap-12', className)}>
      <h2 className="text-display-h2-mobile text-text-primary lg:flex-1 lg:text-display-h2">{title}</h2>
      <div className="flex flex-col gap-1.5 lg:flex-1">
        <p className="text-body-s text-text-secondary">{challengeLabel}</p>
        <p className="text-body-l text-text-primary">{challenge}</p>
      </div>
    </div>
  )
}
