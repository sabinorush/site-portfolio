import { site } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { Button } from './Button'

export type LinkedInBadgeDetail = {
  label: string
  value: string
}

export type LinkedInBadgeProps = {
  headline: string
  details: LinkedInBadgeDetail[]
  actionLabel: string
  name?: string
  photoSrc?: string
  profileUrl?: string
  className?: string
}

/*
  Profile card in the style of LinkedIn's badge (Figma "LinkedIn Badge", 6:63), linking to the profile.
  LinkedIn's official badge script can't be used: its endpoint answers HTML where the script expects JSONP,
  and browsers block it (X-Content-Type-Options: nosniff).
*/
export function LinkedInBadge({
  headline,
  details,
  actionLabel,
  name = site.name,
  photoSrc = site.photoUrl,
  profileUrl = site.linkedinUrl,
  className,
}: LinkedInBadgeProps) {
  return (
    <div
      className={cn(
        'flex w-85 max-w-full flex-col items-center gap-1 overflow-hidden rounded-lg border border-border-default bg-bg-surface pb-5',
        className,
      )}
    >
      <div className="h-14 w-full bg-linear-to-r from-bg-accent-subtle to-bg-raised" />
      <Avatar src={photoSrc} alt="" size={88} />
      <p className="px-5 text-center text-heading-card text-text-primary">{name}</p>
      <p className="px-5 text-center text-body-s text-text-secondary">{headline}</p>
      <dl className="flex w-full flex-col gap-1.5 border-t border-border-default px-5 pt-3 text-body-s">
        {details.map((detail) => (
          <div key={detail.label} className="flex items-start gap-2">
            <dt className="w-20 shrink-0 text-text-secondary">{detail.label}</dt>
            <dd className="min-w-0 flex-1 text-text-primary">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex pt-3">
        <Button
          variant="secondary"
          label={actionLabel}
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          {...trackClick('linkedin', 'cartao')}
        />
      </div>
    </div>
  )
}
