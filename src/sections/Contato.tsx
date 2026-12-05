import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { LinkedInBadge } from '@/components/LinkedInBadge'
import { contato } from '@/data/perfil'
import { sectionIds, site } from '@/data/site'
import { CopyEmailButton } from './perfil/CopyEmailButton'

const titleId = 'contato-titulo'

// Figma "Contato" (desktop 10:403, mobile 11:312): pitch with LinkedIn and e-mail, LinkedIn badge beside it.
export function Contato() {
  return (
    <section id={sectionIds.contato} aria-labelledby={titleId} className="border-t border-border-default py-14 lg:py-24">
      <Container className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-4 lg:min-w-0 lg:flex-1">
          <h2 id={titleId} className="text-display-h2-mobile text-text-primary lg:text-display-h2">
            {contato.title}
          </h2>
          <p className="text-body-l text-text-secondary">{contato.lead}</p>
          <div className="flex flex-wrap gap-2.5">
            <Button label={contato.linkedinLabel} href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" />
            <CopyEmailButton
              email={site.email}
              label={contato.copyEmailLabel}
              copiedLabel={contato.copiedLabel}
              copiedAnnouncement={contato.copiedAnnouncement}
              failedAnnouncement={contato.copyFailedAnnouncement}
            />
          </div>
          <a
            href={`mailto:${site.email}`}
            className="rounded-sm text-mono-m text-text-secondary underline transition-colors hover:text-text-primary"
          >
            {site.email}
          </a>
        </div>
        <div className="flex justify-center lg:min-w-0 lg:flex-1">
          <LinkedInBadge
            headline={contato.badge.headline}
            details={contato.badge.details}
            actionLabel={contato.badge.actionLabel}
          />
        </div>
      </Container>
    </section>
  )
}
