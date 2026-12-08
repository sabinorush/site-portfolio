import { Button } from '@/components/Button'
import { experiencia } from '@/data/experiencia'
import { sectionIds, site } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { ChipGroupList } from './experiencia/ChipGroupList'
import { Timeline } from './experiencia/Timeline'

const titleId = 'experiencia-titulo'

// Figma "Experiência" (95:841 desktop, 127:2066 mobile): profile on the left, timeline on the right.
export function Experiencia() {
  return (
    <section id={sectionIds.experiencia} aria-labelledby={titleId} className="pt-16 pb-18 lg:py-24">
      <div className="secao-container flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-18">
        <div className="flex flex-col gap-6 lg:w-100 lg:shrink-0">
          <p className="text-eyebrow text-text-secondary">{experiencia.eyebrow}</p>
          <h2 id={titleId} className="text-display-profile-mobile text-text-primary lg:text-display-profile">
            {experiencia.title}
          </h2>
          <p className="text-body-l text-text-secondary">{experiencia.lead}</p>
          <div className="flex flex-wrap gap-2.5">
            <Button
              label={experiencia.linkedinLabel}
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              {...trackClick('linkedin', 'experiencia')}
            />
            <Button
              variant="secondary"
              label={experiencia.githubLabel}
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              {...trackClick('github', 'experiencia')}
            />
          </div>
          {experiencia.chipGroups.map((group) => (
            <ChipGroupList key={group.label} group={group} />
          ))}
        </div>
        <Timeline entries={experiencia.timeline} className="lg:min-w-0 lg:flex-1" />
      </div>
    </section>
  )
}
