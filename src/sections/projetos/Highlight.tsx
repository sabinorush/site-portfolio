import { useSyncExternalStore, type MouseEvent } from 'react'
import { Button } from '@/components/Button'
import { Tag } from '@/components/Tag'
import { projects, projetosCopy } from '@/data/projetos'
import { sectionIds } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { prefillContact, type ProjectSlug } from '@/lib/page-events'
import { DesktopJourney, MobileJourney } from './Journey'
import { journeys } from './journeys'

const desktopQuery = '(min-width: 64rem)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(desktopQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

// Only one journey layout is mounted, so the phones animate once and the mobile tabs are not doubled.
function useDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktopQuery).matches,
    () => true,
  )
}

/*
  Figma "Destaque" (101:987 desktop, 127:1922 mobile): the project in focus, with its challenge, what was
  delivered, the 3-step journey on phones, the stack and a call to the contact form.
*/
export function Highlight({ slug }: { slug: ProjectSlug }) {
  const desktop = useDesktop()
  const project = projects[slug]
  const { highlight } = project
  const { screens, timing } = journeys[slug]
  const journeyLabel = `${projetosCopy.journeyLabel}: ${highlight.titleLines.join(' ')}`
  const Journey = desktop ? DesktopJourney : MobileJourney

  const talkAboutProject = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    prefillContact(highlight.cta.subject)
  }

  return (
    <div className="flex flex-col gap-6 rounded-xl bg-bg-page px-4 py-6 lg:gap-10 lg:p-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 lg:w-140">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Tag label={projetosCopy.highlightTag} tone="accent" />
            <p className="text-mono-s text-text-secondary">{project.meta}</p>
          </div>
          <h3 className="text-project-title-mobile text-text-primary lg:text-project-title">
            {highlight.titleLines[0]}
            <br />
            {highlight.titleLines[1]}
          </h3>
          <p className="text-body-l text-text-secondary">{highlight.challenge}</p>
        </div>
        <ul className="flex flex-col gap-3 lg:w-105">
          {highlight.deliveries.map((delivery) => (
            <li key={delivery} className="flex items-start gap-2.5 lg:items-center">
              <span aria-hidden="true" className="mt-1 size-[7px] shrink-0 rounded-[1.5px] bg-bg-accent lg:mt-0" />
              <span className="text-body-m-medium text-text-primary">{delivery}</span>
            </li>
          ))}
        </ul>
      </div>

      <Journey key={slug} screens={screens} timing={timing} steps={highlight.steps} label={journeyLabel} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1.5 border-t border-border-default pt-5 text-mono-s text-text-secondary">
          <p>{highlight.stack[0]}</p>
          <p>{highlight.stack[1]}</p>
        </div>
        <div className="pt-2">
          <Button
            label={highlight.cta.label}
            href={`#${sectionIds.contato}`}
            onClick={talkAboutProject}
            {...trackClick('contato', `projetos-${slug}`)}
          />
        </div>
      </div>
    </div>
  )
}
