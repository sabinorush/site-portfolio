import { Button } from '@/components/Button'
import { trackClick } from '@/lib/analytics'
import { Container } from '@/components/Container'
import { hero } from '@/data/hero'
import { AgentChat } from './hero/AgentChat'
import { RichText } from './page/RichText'

// Figma "Hero" (7:17 desktop, 11:6 mobile): intro and agent chat side by side on desktop, stacked on mobile,
// with the proof line below.
export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="py-10 lg:pt-24 lg:pb-16">
      <Container className="flex flex-col gap-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex min-w-0 flex-col gap-4.5 lg:flex-1">
            <h1 id="hero-titulo" className="text-display-h1-mobile text-text-primary lg:max-w-110 lg:text-display-h1">
              {hero.title}
            </h1>
            <p className="text-body-l text-text-secondary">
              {hero.lead.before}
              <span className="text-text-primary">{hero.lead.highlight}</span>
              {hero.lead.after}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Button label={hero.primaryAction.label} href={hero.primaryAction.href} {...trackClick('contato', 'topo')} />
              <Button
                variant="secondary"
                label={hero.secondaryAction.label}
                href={hero.secondaryAction.href}
                {...trackClick('curriculo', 'topo')}
              />
            </div>
          </div>
          <AgentChat className="lg:w-150 lg:shrink-0" />
        </div>
        <p className="border-t border-border-default pt-5 text-body-s text-text-primary">
          {hero.proof.lead}
          <span className="text-text-secondary">
            <RichText parts={hero.proof.rest} place="topo" />
          </span>
        </p>
      </Container>
    </section>
  )
}
