import type { RichText as RichTextParts } from '@/data/hero'
import { cn } from '@/lib/utils'

// Text with inline links. Web links open in a new tab; mailto links do not.
export function RichText({ parts, linkClassName }: { parts: RichTextParts; linkClassName?: string }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part
    const external = part.href.startsWith('http')
    return (
      <a
        key={index}
        href={part.href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        className={cn('rounded-sm transition-colors hover:text-text-primary', linkClassName)}
      >
        {part.label}
      </a>
    )
  })
}
