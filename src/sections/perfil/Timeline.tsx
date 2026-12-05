import type { TimelineEntry } from '@/data/perfil'
import { cn } from '@/lib/utils'

// Experiência timeline (Figma 10:368 / 11:280): period in mono on the left, role and summary on the right.
export function Timeline({ entries, className }: { entries: TimelineEntry[]; className?: string }) {
  return (
    <ol className={cn('flex flex-col border-t border-border-default', className)}>
      {entries.map((entry) => (
        <li key={entry.title} className="flex items-start gap-5 border-b border-border-default py-4.5">
          <p className="w-23 shrink-0 text-mono-m text-text-secondary lg:w-37.5">{entry.period}</p>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-body-m-medium text-text-primary">{entry.title}</h3>
            <p className="text-body-s text-text-secondary">{entry.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
