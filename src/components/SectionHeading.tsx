import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: string
  subtitle?: string
  center?: boolean
}

export function SectionHeading({ eyebrow, title, subtitle, center }: Props) {
  return (
    <BlurFade delay={0.1} inView>
      <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
        <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
          {eyebrow}
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-black tracking-tight text-foreground">
          {title}
        </h2>
        {subtitle && <p className="mt-4 text-muted-foreground leading-relaxed">{subtitle}</p>}
      </div>
    </BlurFade>
  )
}
