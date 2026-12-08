import type { ServiceGroup } from '@/data/servicos'

// One column of "O que eu faço" (Figma "Grupo · Sites"): title, description and the list of services.
export function ServiceGroupColumn({ group }: { group: ServiceGroup }) {
  return (
    <div id={group.id} className="flex flex-col gap-4 border-t border-border-strong pt-7 lg:min-w-0 lg:flex-1">
      <h3 className="text-heading-group text-text-primary">{group.title}</h3>
      <p className="text-body-s text-text-secondary">{group.description}</p>
      <ul className="flex flex-col pt-3">
        {group.services.map((service) => (
          <li key={service} className="border-t border-border-default py-3.5 text-body-m-medium text-text-primary">
            {service}
          </li>
        ))}
      </ul>
    </div>
  )
}
