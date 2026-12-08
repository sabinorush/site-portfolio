import type { MouseEvent } from 'react'
import { Button } from '@/components/Button'
import { servicos } from '@/data/servicos'
import { sectionIds } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { prefillContact } from '@/lib/page-events'
import { ServiceGroupColumn } from './servicos/ServiceGroupColumn'

const titleId = 'servicos-titulo'

function talkAboutProject(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault()
  prefillContact('outro')
}

// Figma "O que eu faço" (95:800 desktop, 127:1881 mobile): title and lead, three service groups and a call to the form.
export function Servicos() {
  return (
    <section id={sectionIds.servicos} aria-labelledby={titleId} className="pt-8 pb-18 lg:pt-12 lg:pb-30">
      <div className="secao-container flex flex-col gap-10 lg:gap-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-5 lg:max-w-170">
            <p className="text-eyebrow text-text-secondary">{servicos.eyebrow}</p>
            <h2 id={titleId} className="text-display-section-mobile text-text-primary lg:text-display-section">
              {servicos.title}
            </h2>
          </div>
          <p className="text-body-l text-text-secondary lg:w-110 lg:shrink-0">{servicos.lead}</p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-8">
          {servicos.groups.map((group) => (
            <ServiceGroupColumn key={group.title} group={group} />
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-6">
          <p className="text-body-l text-text-secondary">{servicos.quickContact.text}</p>
          <Button
            label={servicos.quickContact.buttonLabel}
            href={`#${sectionIds.contato}`}
            onClick={talkAboutProject}
            {...trackClick('contato', 'servicos')}
          />
        </div>
      </div>
    </section>
  )
}
