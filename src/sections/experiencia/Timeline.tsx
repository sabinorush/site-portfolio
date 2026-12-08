import type { TimelineEntry } from '@/data/experiencia'
import { cn } from '@/lib/utils'

// Experiência timeline (Figma 95:872 / 127:2096): period above the role on mobile, in a 150px column on desktop.
export function Timeline({ entries, className }: { entries: readonly TimelineEntry[]; className?: string }) {
  return (
    <ol className={cn('flex flex-col border-t border-border-default', className)}>
      {entries.map((entry) => (
        <li key={entry.title} className="flex flex-col gap-1.5 border-b border-border-default py-4.5 lg:flex-row lg:gap-5">
          <p className="text-mono-m text-text-secondary lg:w-37.5 lg:shrink-0">{entry.period}</p>
          <div className="flex min-w-0 flex-col gap-1 lg:flex-1">
            <h3 className="text-body-m-medium text-text-primary">{entry.title}</h3>
            <p className="text-body-s text-text-secondary">{entry.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
