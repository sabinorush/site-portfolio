import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Figma "Tag" (2:13). Neutral: category. Example: marks illustrative content. Accent: real project.
const tagVariants = cva('inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-0.75 text-caption', {
  variants: {
    tone: {
      neutral: 'border-border-default text-text-secondary',
      example: 'border-border-warning text-text-warning',
      accent: 'border-border-accent text-text-accent',
    },
  },
  defaultVariants: { tone: 'neutral' },
})

export type TagTone = 'neutral' | 'example' | 'accent'

export type TagProps = {
  label: string
  tone?: TagTone
  className?: string
}

export function Tag({ label, tone = 'neutral', className }: TagProps) {
  return <span className={cn(tagVariants({ tone }), className)}>{label}</span>
}
