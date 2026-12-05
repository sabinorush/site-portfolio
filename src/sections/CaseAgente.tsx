import { CaseHeader } from '@/components/CaseHeader'
import { Container } from '@/components/Container'
import { DecisionItem } from '@/components/DecisionItem'
import { FlowDiagram } from '@/components/FlowDiagram'
import { Panel } from '@/components/Panel'
import { caseAgente } from '@/data/case-agente'
import { AgentDemo } from './case-agente/AgentDemo'

// Case "Agente de IA" (Figma 8:26 desktop, 11:38 mobile): header, flow, chat demo with trace, then two panels.
export function CaseAgente() {
  const { benefits, decisions } = caseAgente
  return (
    <section className="border-t border-border-default py-14 lg:py-24">
      <Container className="flex flex-col gap-7">
        <CaseHeader title={caseAgente.title} challengeLabel={caseAgente.challengeLabel} challenge={caseAgente.challenge} />
        <FlowDiagram nodes={caseAgente.flow} />
        <AgentDemo />
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title={benefits.title}>
            <ul className="flex flex-col gap-3.5 p-4">
              {benefits.items.map((item) => (
                <DecisionItem key={item.point} as="li" {...item} />
              ))}
            </ul>
          </Panel>
          <Panel title={decisions.title}>
            <div className="flex flex-col gap-3.5 p-4">
              <ul className="flex flex-col gap-3.5">
                {decisions.items.map((item) => (
                  <DecisionItem key={item.point} as="li" {...item} />
                ))}
              </ul>
              <p className="border-t border-border-default pt-3.5 text-mono-s break-words text-text-primary">{decisions.stack}</p>
            </div>
          </Panel>
        </div>
      </Container>
    </section>
  )
}
