import { CaseHeader } from '@/components/CaseHeader'
import { FlowDiagram } from '@/components/FlowDiagram'
import { LayerGrid } from '@/components/LayerGrid'
import { Metric } from '@/components/Metric'
import { OfferCard } from '@/components/OfferCard'
import { Panel } from '@/components/Panel'
import { ProblemSolutionRow } from '@/components/ProblemSolutionRow'
import { TelegramAlert } from '@/components/TelegramAlert'
import type { Solution, SolutionId } from '@/data/case-sob-medida'
import { cn } from '@/lib/utils'
import { ProductPanel } from './ProductPanel'

type SolutionViewProps = {
  solution: Solution
  others: Solution[]
  othersTitle: string
  offerAction: string
  onSelect: (id: SolutionId) => void
  headingId: string
}

/*
  One solution of the case (Figma 9:184 desktop, 11:153 mobile): header, flow, "Produto" band, architecture,
  observability (when the solution has it) and the cards of the other solutions.
*/
export function SolutionView({ solution, others, othersTitle, offerAction, onSelect, headingId }: SolutionViewProps) {
  const { metrics, alerts } = solution

  return (
    <div className="flex flex-col gap-7">
      <CaseHeader title={solution.title} challenge={solution.challenge} headingId={headingId} />

      <FlowDiagram nodes={solution.flow} />

      <div className="flex flex-col gap-5 lg:flex-row">
        <ProductPanel product={solution.product} />
        <Panel title={solution.problems.title} className="lg:min-w-0 lg:flex-1">
          <ul className="divide-y divide-border-default">
            {solution.problems.rows.map((row) => (
              <ProblemSolutionRow key={row.problem} as="li" problem={row.problem} solution={row.solution} />
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title={solution.layers.title} meta={solution.layers.meta}>
        <LayerGrid layers={solution.layers.items} columns={4} />
      </Panel>

      {(metrics || alerts) && (
        <div className="flex flex-col gap-5 lg:flex-row">
          {metrics && (
            <Panel title={metrics.title} meta={metrics.meta} className={alerts ? 'lg:w-170 lg:shrink-0' : 'lg:flex-1'}>
              {metrics.rows.map((row, i) => (
                <div key={i} className={cn('flex flex-col lg:flex-1 lg:flex-row', i > 0 && 'border-t border-border-default')}>
                  {row.map((metric) => (
                    <Metric key={metric.label} {...metric} className="lg:min-w-0 lg:flex-1" />
                  ))}
                </div>
              ))}
            </Panel>
          )}
          {alerts && (
            <Panel title={alerts.title} meta={alerts.meta} className="lg:min-w-0 lg:flex-1">
              <ul className="flex flex-col gap-2.5 p-4">
                {alerts.items.map((alert) => (
                  <li key={alert.time + alert.message}>
                    <TelegramAlert bot={alerts.bot} tone={alert.tone} message={alert.message} time={alert.time} />
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4 pt-6">
        <h3 className="text-heading-h3 text-text-primary">{othersTitle}</h3>
        <ul className="flex flex-col gap-4 lg:flex-row">
          {others.map((other) => (
            <li key={other.id} className="flex lg:min-w-0 lg:flex-1">
              <OfferCard
                title={other.offer.title}
                body={other.offer.body}
                chain={other.offer.chain}
                action={offerAction}
                onClick={() => onSelect(other.id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
