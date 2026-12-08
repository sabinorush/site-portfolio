import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { hero } from '@/data/hero'
import { site } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { dotTransition, entryDelays, entryTransition } from '@/lib/entry'
import { AgentChat } from './hero/AgentChat'

// A block of the first screen that falls into place on load (Figma "v2 · Entrada", 154:1957).
function Falls({
  delay,
  distance = 24,
  className,
  children,
}: {
  delay: number
  distance?: number
  className?: string
  children: ReactNode
}) {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: -distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={entryTransition(delay)}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Figma "Hero" (94:753 desktop, 127:1840 mobile): the big title, then the intro beside the agent chat
// (stacked on mobile), then the proof row.
export function Hero() {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <section aria-labelledby="hero-titulo" className="pt-10 pb-14 lg:pt-20 lg:pb-24">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <h1 id="hero-titulo" className="text-display-hero-mobile text-text-primary lg:text-display-hero">
          <Falls delay={entryDelays.titleLine1}>{hero.title.line1}</Falls>
          <Falls delay={entryDelays.titleLine2}>
            {hero.title.line2}
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={dotTransition}
              className="inline-block text-text-accent"
            >
              {hero.title.dot}
            </motion.span>
          </Falls>
        </h1>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          <div className="flex flex-col gap-7 lg:w-105 lg:shrink-0">
            <Falls delay={entryDelays.who} className="flex flex-col gap-0.5">
              <p className="text-body-m-medium text-text-primary">{site.name}</p>
              <p className="text-caption text-text-secondary">{hero.role}</p>
            </Falls>
            <Falls delay={entryDelays.lead}>
              <p className="text-body-l text-text-secondary">
                {hero.lead.before}
                <span className="text-text-primary">{hero.lead.highlight}</span>
                {hero.lead.after}
              </p>
            </Falls>
            <Falls delay={entryDelays.actions} className="flex flex-wrap gap-2.5">
              <Button label={hero.primaryAction.label} href={hero.primaryAction.href} {...trackClick('contato', 'topo')} />
              <Button variant="secondary" label={hero.secondaryAction.label} href={hero.secondaryAction.href} />
            </Falls>
          </div>

          <Falls delay={entryDelays.chat} distance={32} className="min-w-0 lg:flex-1">
            <AgentChat />
          </Falls>
        </div>

        <Falls delay={entryDelays.proof}>
          <dl className="flex flex-col border-y border-border-default lg:flex-row">
            {hero.proof.map((item, index) => (
              <div
                key={item.label}
                className={
                  index === 0
                    ? 'flex flex-col-reverse gap-1.5 py-5.5 lg:flex-1 lg:py-6 lg:pr-7'
                    : 'flex flex-col-reverse gap-1.5 border-t border-border-default py-5.5 lg:flex-1 lg:border-t-0 lg:border-l lg:px-7 lg:py-6'
                }
              >
                <dt className="text-mono-s text-text-secondary">{item.label}</dt>
                <dd className="text-proof-mobile text-text-primary lg:text-proof">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Falls>
      </Container>
    </section>
  )
}
