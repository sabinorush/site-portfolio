import type { MouseEvent } from 'react'
import { servicos, type Service, type ServiceGroup } from '@/data/servicos'
import { sectionIds } from '@/data/site'
import { selectProject } from '@/lib/page-events'

// A service row: opens the project that shows it in the Projetos highlight.
function ServiceLink({ service }: { service: Service }) {
  const openExample = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    selectProject(service.project)
  }
  return (
    <a
      href={`#${sectionIds.projetos}`}
      onClick={openExample}
      className="group flex items-center justify-between gap-4 py-3.5 text-body-m-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent"
    >
      {service.label}
      <span className="shrink-0 text-caption text-text-secondary transition-colors group-hover:text-text-accent">
        {servicos.exampleLink} ↓
      </span>
    </a>
  )
}

// One column of "O que eu faço" (Figma "Grupo · Sites"): title, description and the list of services.
export function ServiceGroupColumn({ group }: { group: ServiceGroup }) {
  return (
    <div id={group.id} className="flex flex-col gap-4 border-t border-border-strong pt-7 lg:min-w-0 lg:flex-1">
      <h3 className="text-heading-group text-text-primary">{group.title}</h3>
      <p className="text-body-s text-text-secondary">{group.description}</p>
      <ul className="flex flex-col pt-3">
        {group.services.map((service) => (
          <li key={service.label} className="border-t border-border-default">
            <ServiceLink service={service} />
          </li>
        ))}
      </ul>
    </div>
  )
}
