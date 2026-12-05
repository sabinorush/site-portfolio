import { CaseHeader } from '@/components/CaseHeader'
import { Container } from '@/components/Container'
import { DecisionItem } from '@/components/DecisionItem'
import { FlowDiagram } from '@/components/FlowDiagram'
import { LayerGrid } from '@/components/LayerGrid'
import { Panel } from '@/components/Panel'
import { ProblemSolutionRow } from '@/components/ProblemSolutionRow'
import { caseCrm } from '@/data/case-crm'
import { LeadJourney } from './case-crm/LeadJourney'

// Case "Site + CRM" (Figma 44:3 desktop, 45:97 mobile). Only the lead journey is animated.
export function CaseCrm() {
  const { problems, decisions, layers } = caseCrm
  return (
    <section aria-label={caseCrm.title} className="border-t border-border-default py-14 lg:py-24">
      <Container className="flex flex-col gap-7">
        <CaseHeader title={caseCrm.title} challengeLabel={caseCrm.challengeLabel} challenge={caseCrm.challenge} />
        <FlowDiagram nodes={caseCrm.flow} />
        <LeadJourney />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch">
          <Panel title={problems.title} className="lg:min-w-0 lg:flex-1">
            <ul className="divide-y divide-border-default">
              {problems.rows.map((row) => (
                <ProblemSolutionRow key={row.problem} as="li" problem={row.problem} solution={row.solution} />
              ))}
            </ul>
          </Panel>
          <Panel title={decisions.title} className="lg:min-w-0 lg:flex-1">
            <div className="flex flex-col gap-3.5 p-4">
              <ul className="flex flex-col gap-3.5">
                {decisions.items.map((item) => (
                  <DecisionItem key={item.point} as="li" point={item.point} reason={item.reason} />
                ))}
              </ul>
              <p className="border-t border-border-default pt-3.5 text-mono-s text-text-primary">{decisions.stack}</p>
            </div>
          </Panel>
        </div>
        <Panel title={layers.title} meta={layers.meta}>
          <LayerGrid layers={layers.items} columns={5} />
        </Panel>
      </Container>
    </section>
  )
}
