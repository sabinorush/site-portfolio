import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/Button'
import { trackClick } from '@/lib/analytics'

const FEEDBACK_MS = 2000

type CopyEmailButtonProps = {
  email: string
  label: string
  copiedLabel: string
  copiedAnnouncement: string
  failedAnnouncement: string
  /** Part of the page the click came from, for analytics. */
  place: string
}

// Secondary button that copies the e-mail, shows the copied label for a moment and announces the result.
export function CopyEmailButton({ email, label, copiedLabel, copiedAnnouncement, failedAnnouncement, place }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  async function copy() {
    window.clearTimeout(timeoutRef.current)
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    timeoutRef.current = window.setTimeout(() => setStatus('idle'), FEEDBACK_MS)
  }

  const copied = status === 'copied'

  return (
    <>
      <Button
        variant="secondary"
        onClick={copy}
        {...trackClick('copiar-email', place)}
        aria-label={label}
        label={
          // Both labels share one grid cell so the button keeps the width of the longer one.
          <span className="grid">
            <span className={copied ? 'invisible col-start-1 row-start-1' : 'col-start-1 row-start-1'}>{label}</span>
            <span aria-hidden="true" className={copied ? 'col-start-1 row-start-1' : 'invisible col-start-1 row-start-1'}>
              {copiedLabel}
            </span>
          </span>
        }
      />
      <span role="status" className="sr-only">
        {status === 'copied' ? copiedAnnouncement : status === 'failed' ? failedAnnouncement : ''}
      </span>
    </>
  )
}
