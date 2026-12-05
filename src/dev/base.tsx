// Gallery of the W1 "base" components, with the sample texts of the Figma "Componentes" page.
import type { ReactNode } from 'react'
import { useState } from 'react'
import { site } from '@/data/site'
import { Avatar } from '@/components/Avatar'
import { Button } from '@/components/Button'
import { CaseHeader } from '@/components/CaseHeader'
import { LinkedInBadge } from '@/components/LinkedInBadge'
import { Metric } from '@/components/Metric'
import { NavLink } from '@/components/NavLink'
import { Panel } from '@/components/Panel'
import { PanelHeader } from '@/components/PanelHeader'
import { QuestionChip } from '@/components/QuestionChip'
import { SiteHeader } from '@/components/SiteHeader'
import { Tag } from '@/components/Tag'

function Item({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-mono-s text-text-secondary">{name}</h3>
      {children}
    </section>
  )
}

const problemRows = [
  ['Quem procura no Google não acha', '→ SEO local: título, descrição e dados de negócio local, ligados ao Perfil da Empresa no Google.'],
  ['Cliente abre no celular e desiste', '→ Página leve, feita primeiro para o celular, que abre rápido até no 4G.'],
  ['Ninguém sabe preço nem horário', '→ Serviços, preços e horário de funcionamento à vista, sem precisar perguntar.'],
]

function ChipDemo() {
  const [asked, setAsked] = useState(false)
  return <QuestionChip label="Me mostra um exemplo" disabled={asked} onClick={() => setAsked(true)} />
}

export function BaseGallery() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-heading-h3">Base</h2>

      <Item name="SiteHeader">
        <div className="-mx-8 border-y border-border-default">
          <SiteHeader className="static" />
        </div>
      </Item>

      <Item name="Button">
        <div className="flex flex-wrap gap-4">
          <Button label="Falar com o Gustavo" href="#" />
          <Button label="Falar com o Gustavo" variant="secondary" />
        </div>
      </Item>

      <Item name="Tag">
        <div className="flex flex-wrap gap-4">
          <Tag label="Agente de IA" />
          <Tag label="Agente de IA" tone="example" />
          <Tag label="Agente de IA" tone="accent" />
        </div>
      </Item>

      <Item name="QuestionChip">
        <div className="flex flex-wrap gap-4">
          <ChipDemo />
          <QuestionChip label="Me mostra um exemplo" disabled />
        </div>
      </Item>

      <Item name="NavLink">
        <div className="flex gap-2.5">
          <NavLink label="Soluções" href="#" />
          <NavLink label="Experiência" href="#" />
          <NavLink label="Contato" href="#" />
        </div>
      </Item>

      <Item name="Avatar">
        <div className="flex items-end gap-4">
          <Avatar src={site.photoUrl} alt={site.name} size={32} />
          <Avatar src={site.photoUrl} alt={site.name} size={72} />
          <Avatar src={site.photoUrl} alt={site.name} />
        </div>
      </Item>

      <Item name="PanelHeader">
        <div className="w-full max-w-140 rounded-lg border border-border-default">
          <PanelHeader title="Decisões técnicas" meta="atualizado agora" />
        </div>
      </Item>

      <Item name="Panel">
        <Panel title="Problema do negócio → solução" className="max-w-145">
          {problemRows.map(([problem, solution]) => (
            <div key={problem} className="flex flex-col gap-1 border-t border-border-default px-4 py-3.5 first:border-t-0 lg:flex-row lg:gap-5">
              <p className="text-body-s-medium lg:w-62.5 lg:shrink-0">{problem}</p>
              <p className="text-body-s text-text-secondary lg:flex-1">{solution}</p>
            </div>
          ))}
        </Panel>
        <Panel title="Saúde do sistema" meta="atualizado agora" className="max-w-145">
          <div className="grid grid-cols-2">
            <Metric label="Erro no checkout" value="0,3%" hint="alerta acima de 2% em 5 min" />
            <Metric label="Pedidos por minuto" value="42" />
          </div>
        </Panel>
      </Item>

      <Item name="Metric">
        <div className="flex gap-4">
          <Metric label="Erro no checkout" value="0,3%" hint="alerta acima de 2% em 5 min" className="w-55" />
          <Metric label="Erro no checkout" value="0,3%" className="w-55" />
        </div>
      </Item>

      <Item name="CaseHeader">
        <CaseHeader
          title="Site de uma página que coloca o negócio no Google"
          challenge={`Uma barbearia vive de indicação e do Instagram. Quem procura "barbearia perto de mim" no Google não encontra ela, e quem encontra não acha o horário, os preços nem um jeito rápido de agendar.`}
        />
      </Item>

      <Item name="LinkedInBadge">
        <LinkedInBadge
          headline="Engenheiro de software back-end"
          details={[
            { label: 'Empresa', value: 'Empresa atual', pending: true },
            { label: 'Formação', value: 'Faculdade de Tecnologia Impacta' },
          ]}
          actionLabel="Ver perfil"
        />
      </Item>
    </div>
  )
}
