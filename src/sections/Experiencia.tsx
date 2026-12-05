import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Tag } from '@/components/Tag'
import { experiencia } from '@/data/perfil'
import { sectionIds, site } from '@/data/site'
import { ChipGroupList } from './perfil/ChipGroupList'
import { Timeline } from './perfil/Timeline'

const titleId = 'experiencia-titulo'

// Figma "Experiência" (desktop 10:363, mobile 11:275): profile on the left, timeline on the right.
export function Experiencia() {
  return (
    <section
      id={sectionIds.experiencia}
      aria-labelledby={titleId}
      className="border-t border-border-default py-14 lg:py-24"
    >
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-18">
        <div className="flex flex-col gap-5 lg:w-100 lg:shrink-0 lg:gap-6">
          <h2 id={titleId} className="text-display-h2-mobile text-text-primary lg:text-display-h2">
            {experiencia.title}
          </h2>
          <p className="text-body-l text-text-secondary">{experiencia.lead}</p>
          <div className="flex flex-wrap gap-2.5">
            <Button label={experiencia.linkedinLabel} href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" />
            <Button
              variant="secondary"
              label={experiencia.githubLabel}
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          </div>
          {experiencia.chipGroups.map((group) => (
            <ChipGroupList key={group.label} label={group.label}>
              {group.chips.map((chip) => (
                <li key={chip}>
                  <Tag label={chip} />
                </li>
              ))}
            </ChipGroupList>
          ))}
        </div>
        <Timeline entries={experiencia.timeline} className="lg:min-w-0 lg:flex-1" />
      </Container>
    </section>
  )
}
