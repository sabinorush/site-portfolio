// Gallery of the W1 "diagramas" components, with the sample texts of the Figma "Componentes" page.
import type { ReactNode } from 'react'
import { DecisionItem } from '@/components/DecisionItem'
import { FlowConnector } from '@/components/FlowConnector'
import { FlowDiagram } from '@/components/FlowDiagram'
import { FlowNode, type FlowNodeProps } from '@/components/FlowNode'
import { LayerCell, type LayerCellProps } from '@/components/LayerCell'
import { LayerGrid } from '@/components/LayerGrid'
import { LayerRow } from '@/components/LayerRow'
import { LifecyclePhase } from '@/components/LifecyclePhase'
import { OfferCard } from '@/components/OfferCard'
import { ProblemSolutionRow } from '@/components/ProblemSolutionRow'

function Item({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-mono-s text-text-secondary">{name}</h3>
      {children}
    </section>
  )
}

const lojaFlow: FlowNodeProps[] = [
  { title: 'Vitrine', detail: 'busca, filtros, coleções' },
  { title: 'Produto', detail: 'tamanho, cor, estoque' },
  { title: 'Sacola', detail: 'totais, frete, desconto PIX' },
  { title: 'Checkout', detail: 'PIX · cartão · boleto', type: 'ai', badge: 'Núcleo' },
  { title: 'Pedido', detail: 'acompanhado em Minha conta' },
]

const siteLayers: LayerCellProps[] = [
  {
    layer: 'Página',
    description: 'Uma página estática gerada antes de publicar: abre rápido e quase não tem o que quebrar.',
    tools: 'Next.js · Tailwind',
  },
  {
    layer: 'Hospedagem e domínio',
    description: 'Hospedagem em CDN com custo baixo, domínio próprio e HTTPS automático.',
    tools: 'Cloudflare Pages · DNS',
  },
  {
    layer: 'Busca no Google',
    description: 'Sitemap, meta tags, dados estruturados de negócio local e cadastro no Search Console.',
    tools: 'Schema.org · Search Console',
  },
  {
    layer: 'Medição',
    description: 'Quantos clicaram em WhatsApp, ligar e rota, para saber se o site traz cliente.',
    tools: 'Google Analytics',
  },
]

const filasLayer: LayerCellProps = {
  layer: 'Filas e eventos',
  description: 'E-mails, alertas de estoque e webhooks processados fora da requisição, com nova tentativa automática.',
  tools: 'Redis · jobs · retry',
}

const panel = 'rounded-lg border border-border-default bg-bg-surface'

export function DiagramasGallery() {
  return (
    <div className="flex flex-col gap-12">
      <h2 className="text-heading-h3 text-text-primary">Diagramas</h2>

      <Item name="FlowNode (default / ai / human)">
        <div className="flex flex-wrap gap-6">
          <FlowNode className="w-50" title="Mensagem no WhatsApp" detail="WhatsApp Cloud API" />
          <FlowNode className="w-50" type="ai" badge="IA" title="Mensagem no WhatsApp" detail="WhatsApp Cloud API" />
          <FlowNode className="w-50" type="human" title="Mensagem no WhatsApp" detail="WhatsApp Cloud API" />
        </div>
      </Item>

      <Item name="FlowConnector (horizontal / vertical / responsive)">
        <div className="flex items-center gap-8">
          <FlowConnector orientation="horizontal" />
          <FlowConnector orientation="vertical" />
          <FlowConnector />
        </div>
      </Item>

      <Item name="FlowDiagram (Loja virtual)">
        <FlowDiagram nodes={lojaFlow} aria-label="Fluxo da loja virtual" />
      </Item>

      <Item name="DecisionItem">
        <ul className="flex max-w-115 flex-col gap-4">
          <DecisionItem as="li" point="Webhooks idempotentes." reason="O mesmo lead nunca entra duas vezes." />
        </ul>
      </Item>

      <Item name="ProblemSolutionRow (inline, só a partir de lg / stacked / responsive)">
        <div className="flex flex-col gap-4">
          <ProblemSolutionRow
            className={`hidden max-w-160 lg:flex ${panel}`}
            layout="inline"
            problem="Produto esgotado perde a venda"
            solution={'→ "Avise-me quando chegar": e-mail automático quando o estoque volta.'}
          />
          <ProblemSolutionRow
            className={`max-w-89.5 ${panel}`}
            layout="stacked"
            problem="Produto esgotado perde a venda"
            solution={'→ "Avise-me quando chegar": e-mail automático quando o estoque volta.'}
          />
          <ProblemSolutionRow
            className={panel}
            problem="Produto esgotado perde a venda"
            solution={'→ "Avise-me quando chegar": e-mail automático quando o estoque volta.'}
          />
        </div>
      </Item>

      <Item name="LayerRow">
        <LayerRow className={`max-w-117.5 ${panel}`} {...filasLayer} />
      </Item>

      <Item name="LayerCell">
        <LayerCell className={`max-w-72.5 ${panel}`} {...filasLayer} />
      </Item>

      <Item name="LayerGrid (4 colunas)">
        <LayerGrid className={panel} layers={siteLayers} />
      </Item>

      <Item name="LayerGrid (4×2)">
        <LayerGrid className={panel} layers={[...siteLayers, filasLayer, ...siteLayers.slice(0, 3)]} />
      </Item>

      <Item name="LifecyclePhase">
        <LifecyclePhase
          className="max-w-97.5"
          number="1"
          title="Entender o problema"
          body="Conversas com quem usa, regras do negócio e o que conta como pronto."
          deliverableLabel="Entrega:"
          deliverable="Escopo escrito, com critérios de aceite"
        />
      </Item>

      <Item name="OfferCard (button / link)">
        <div className="flex flex-col gap-6 lg:flex-row">
          <OfferCard
            className="lg:max-w-97.5"
            title="Site + CRM"
            body="Todo formulário do site vira lead no CRM, com origem e campanha, e o vendedor é avisado na hora."
            chain="formulário → webhook → CRM"
            action="Ver solução →"
            onClick={() => {}}
          />
          <OfferCard
            className="lg:max-w-97.5"
            href="#"
            title="Site + CRM"
            body="Todo formulário do site vira lead no CRM, com origem e campanha, e o vendedor é avisado na hora."
            chain="formulário → webhook → CRM"
            action="Ver solução →"
          />
        </div>
      </Item>
    </div>
  )
}
