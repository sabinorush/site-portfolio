import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Page content column: 1180px wide on the 1440 desktop frame, 20px side padding on the 390 mobile frame.
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[calc(var(--container-page)+2.5rem)] px-5', className)}>{children}</div>
}
