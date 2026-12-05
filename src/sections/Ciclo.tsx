import { Container } from '@/components/Container'
import { LifecyclePhase } from '@/components/LifecyclePhase'
import { ciclo } from '@/data/perfil'

const titleId = 'ciclo-titulo'

// Figma "Ciclo de engenharia" (desktop 10:314, mobile 11:262).
export function Ciclo() {
  return (
    <section aria-labelledby={titleId} className="border-t border-border-default py-14 lg:py-24">
      <Container className="flex flex-col gap-4">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-12">
          <h2 id={titleId} className="text-display-h2-mobile text-text-primary lg:flex-1 lg:text-display-h2">
            {ciclo.title}
          </h2>
          <p className="text-body-l text-text-secondary lg:flex-1">{ciclo.lead}</p>
        </div>
        <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {ciclo.phases.map((phase, index) => (
            <LifecyclePhase
              key={phase.title}
              as="li"
              number={index + 1}
              title={phase.title}
              body={phase.body}
              deliverableLabel={ciclo.deliverableLabel}
              deliverable={phase.deliverable}
            />
          ))}
        </ol>
        <p className="text-body-s text-text-secondary">
          <span aria-hidden="true" className="mr-2 text-text-accent">
            ↺
          </span>
          {ciclo.loopNote}
        </p>
      </Container>
    </section>
  )
}
