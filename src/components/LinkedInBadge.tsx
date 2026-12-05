import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { Button } from './Button'

const BADGE_SCRIPT_SRC = 'https://platform.linkedin.com/badges/js/profile.js'

declare global {
  interface Window {
    // Defined by profile.js: renders every badge on the page that has no data-rendered attribute yet.
    LIRenderAll?: () => void
  }
}

// Adds LinkedIn's script once per page. If it is already there, asks it to render badges mounted since.
// While it is still loading nothing else is needed: it renders all badges on its own when it runs.
function renderOfficialBadges() {
  if (window.LIRenderAll) {
    window.LIRenderAll()
    return
  }
  if (document.querySelector(`script[src="${BADGE_SCRIPT_SRC}"]`)) return
  const script = document.createElement('script')
  script.src = BADGE_SCRIPT_SRC
  script.async = true
  document.body.appendChild(script)
}

export type LinkedInBadgeDetail = {
  label: string
  value: string
  // Value still to be filled in: shown in the warning color, as in Figma.
  pending?: boolean
}

export type LinkedInBadgeProps = {
  headline: string
  details: LinkedInBadgeDetail[]
  actionLabel: string
  name?: string
  photoSrc?: string
  profileUrl?: string
  vanity?: string
  className?: string
}

// LinkedIn's official profile badge (dark, large, horizontal). Until it has rendered, or if it never does
// (blocked script, offline), the card from Figma "LinkedIn Badge" (6:63) is shown in its place.
export function LinkedInBadge({
  headline,
  details,
  actionLabel,
  name = site.name,
  photoSrc = site.photoUrl,
  profileUrl = site.linkedinUrl,
  vanity = 'gustavosabino',
  className,
}: LinkedInBadgeProps) {
  const badgeRef = useRef<HTMLDivElement>(null)
  const [official, setOfficial] = useState(false)

  useEffect(() => {
    const badge = badgeRef.current
    if (!badge) return
    // profile.js appends an iframe to the badge and sets its height once the content is in.
    const isRendered = () => badge.querySelector('iframe[height]') !== null
    const observer = new MutationObserver(() => {
      if (isRendered()) {
        setOfficial(true)
        observer.disconnect()
      }
    })
    observer.observe(badge, { childList: true, subtree: true, attributes: true, attributeFilter: ['height'] })
    renderOfficialBadges()
    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn('relative w-85 max-w-full', className)}>
      <div
        ref={badgeRef}
        aria-hidden={!official}
        className={cn(
          'badge-base LI-profile-badge flex justify-center',
          !official && 'pointer-events-none invisible absolute inset-x-0 top-0',
        )}
        data-locale="pt_BR"
        data-size="large"
        data-theme="dark"
        data-type="HORIZONTAL"
        data-vanity={vanity}
        data-version="v1"
      />
      {official ? null : (
        <div className="flex flex-col items-center gap-1 overflow-hidden rounded-lg border border-border-default bg-bg-surface pb-5">
          <div className="h-14 w-full bg-linear-to-r from-bg-accent-subtle to-bg-raised" />
          <Avatar src={photoSrc} alt="" size={88} />
          <p className="px-5 text-center text-heading-card text-text-primary">{name}</p>
          <p className="px-5 text-center text-body-s text-text-secondary">{headline}</p>
          <dl className="flex w-full flex-col gap-1.5 border-t border-border-default px-5 pt-3 text-body-s">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-text-secondary">{detail.label}</dt>
                <dd className={cn('min-w-0 flex-1', detail.pending ? 'text-text-warning' : 'text-text-primary')}>
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex pt-3">
            <Button variant="secondary" label={actionLabel} href={profileUrl} target="_blank" rel="noopener noreferrer" />
          </div>
        </div>
      )}
    </div>
  )
}
