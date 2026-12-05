import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { LinkedInBadge } from '@/components/LinkedInBadge'
import { contato } from '@/data/perfil'
import { trackClick } from '@/lib/analytics'
import { sectionIds, site } from '@/data/site'
import { CopyEmailButton } from './perfil/CopyEmailButton'

const titleId = 'contato-titulo'

/*
  Figma "Contato" (desktop 10:403, mobile 11:312): pitch with LinkedIn and e-mail, LinkedIn card beside it.
  It is the page's finale: at the end of the scroll it fills the screen between the sticky header and the
  footer, and its content grows into place while the section above fades out.
*/
export function Contato() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  // 0 when the section's top enters the screen, 1 at the end of the page.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.35, 1])

  return (
    <section
      ref={sectionRef}
      id={sectionIds.contato}
      aria-labelledby={titleId}
      className="flex min-h-[calc(100svh-12rem)] items-center border-t border-border-default py-14 lg:min-h-[calc(100svh-9rem)] lg:py-24"
    >
      <motion.div className="w-full" style={reduceMotion ? undefined : { scale, opacity }}>
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex flex-col items-start gap-5 lg:min-w-0 lg:flex-1">
            <h2 id={titleId} className="text-display-h1-mobile text-text-primary lg:text-display-h1">
              {contato.title}
            </h2>
            <p className="text-body-l text-text-secondary">{contato.lead}</p>
            <div className="flex flex-wrap gap-2.5">
              <Button
                label={contato.linkedinLabel}
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...trackClick('linkedin', 'contato')}
              />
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
              {...trackClick('email', 'contato')}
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
              className="lg:w-100"
            />
          </div>
        </Container>
      </motion.div>
    </section>
  )
}
