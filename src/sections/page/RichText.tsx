import type { RichText as RichTextParts } from '@/data/hero'
import { trackClick } from '@/lib/analytics'
import { cn } from '@/lib/utils'

// Text with inline links. Web links open in a new tab; mailto links do not. Links with an event are counted as clicks from `place`.
export function RichText({ parts, place, linkClassName }: { parts: RichTextParts; place: string; linkClassName?: string }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part
    const external = part.href.startsWith('http')
    return (
      <a
        key={index}
        href={part.href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...(part.event && trackClick(part.event, place))}
        className={cn('rounded-sm transition-colors hover:text-text-primary', linkClassName)}
      >
        {part.label}
      </a>
    )
  })
}
