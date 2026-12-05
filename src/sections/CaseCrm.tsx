import { CaseHeader } from '@/components/CaseHeader'
import { Container } from '@/components/Container'
import { DecisionItem } from '@/components/DecisionItem'
import { FlowDiagram } from '@/components/FlowDiagram'
import { Panel } from '@/components/Panel'
import { caseCrm } from '@/data/case-crm'
import { CrmFunnel } from './case-crm/CrmFunnel'

// Case "Integração com CRM" (Figma 8:183 desktop, 11:99 mobile). Only the funnel is animated.
export function CaseCrm() {
  const { decisions } = caseCrm
  return (
    <section aria-label={caseCrm.title} className="border-t border-border-default py-14 lg:py-24">
      <Container className="flex flex-col gap-7">
        <CaseHeader title={caseCrm.title} challengeLabel={caseCrm.challengeLabel} challenge={caseCrm.challenge} />
        <FlowDiagram nodes={caseCrm.flow} />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch">
          <CrmFunnel className="lg:w-170 lg:shrink-0" />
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
      </Container>
    </section>
  )
}
