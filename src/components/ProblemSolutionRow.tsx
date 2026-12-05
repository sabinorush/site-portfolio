import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type ProblemSolutionLayout = 'responsive' | 'inline' | 'stacked'

export type ProblemSolutionRowProps = {
  problem: ReactNode
  solution: ReactNode
  /** responsive (default): stacked below lg, inline from lg. */
  layout?: ProblemSolutionLayout
  as?: 'div' | 'li'
  className?: string
}

const row: Record<ProblemSolutionLayout, string> = {
  inline: 'flex-row gap-5',
  stacked: 'flex-col gap-1',
  responsive: 'flex-col gap-1 lg:flex-row lg:gap-5',
}
const problemWidth: Record<ProblemSolutionLayout, string> = {
  inline: 'w-62.5',
  stacked: 'w-full',
  responsive: 'w-full lg:w-62.5',
}

// Product problem -> solution line (Figma "Problem Solution Row" 17:813, Layout=Inline/Stacked).
export function ProblemSolutionRow({ problem, solution, layout = 'responsive', as: Tag = 'div', className }: ProblemSolutionRowProps) {
  return (
    <Tag className={cn('flex items-start px-4 py-3.5 break-words', row[layout], className)}>
      <p className={cn('shrink-0 text-body-s-medium text-text-primary', problemWidth[layout])}>{problem}</p>
      <p className="w-full min-w-0 flex-1 text-body-s text-text-secondary">{solution}</p>
    </Tag>
  )
}
