import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { contato } from '@/data/contato'
import { site } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { onPrefillContact, type ContactSubject } from '@/lib/page-events'
import { FormField } from './FormField'
import { SubjectChips } from './SubjectChips'

type Status = 'idle' | 'sending' | 'success' | 'error'

const { form } = contato

function subjectLabel(subject: ContactSubject | null) {
  return form.subjects.find((option) => option.value === subject)?.label
}

// Figma "Formulário" (95:924 desktop, 127:2132 mobile). Sends to Formspree, which e-mails the message to the owner.
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [subject, setSubject] = useState<ContactSubject | null>(null)
  const successRef = useRef<HTMLHeadingElement>(null)

  // Buttons elsewhere on the page ("Falar sobre um projeto", "Quero uma loja assim") pick the subject here.
  useEffect(
    () =>
      onPrefillContact((next) => {
        setSubject(next)
        setStatus((current) => (current === 'success' ? 'idle' : current))
      }),
    [],
  )

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    const data = new FormData(formElement)
    const label = subjectLabel(subject)
    setStatus('sending')
    try {
      const response = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: label ?? '',
          message: data.get('message'),
          _subject: label ? `${form.mailSubject}: ${label}` : form.mailSubject,
        }),
      })
      if (!response.ok) throw new Error(`Formspree answered ${response.status}`)
      formElement.reset()
      setSubject(null)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const cardClassName =
    'flex flex-col gap-5 rounded-xl border border-border-default bg-bg-surface px-5 py-6 lg:gap-6 lg:p-10'

  if (status === 'success') {
    return (
      <div className={cardClassName}>
        <h3 ref={successRef} tabIndex={-1} className="text-heading-group-mobile text-text-primary lg:text-heading-group">
          {form.success.title}
        </h3>
        <p className="text-body-m text-text-secondary">{form.success.body}</p>
        <Button variant="secondary" label={form.success.againLabel} onClick={() => setStatus('idle')} className="self-start" />
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={submit} aria-labelledby="contato-formulario-titulo" className={cardClassName}>
      <h3 id="contato-formulario-titulo" className="text-heading-group-mobile text-text-primary lg:text-heading-group">
        {form.title}
      </h3>
      <div className="flex flex-col gap-4 lg:flex-row">
        <FormField
          label={form.name.label}
          name="name"
          placeholder={form.name.placeholder}
          autoComplete="name"
          className="lg:min-w-0 lg:flex-1"
        />
        <FormField
          label={form.email.label}
          name="email"
          type="email"
          placeholder={form.email.placeholder}
          autoComplete="email"
          className="lg:min-w-0 lg:flex-1"
        />
      </div>
      <SubjectChips value={subject} onChange={setSubject} />
      <FormField label={form.message.label} name="message" placeholder={form.message.placeholder} multiline />
      {/* One block with the error below, so the empty live region does not add a gap to the card. */}
      <div className="flex flex-col">
        <div className="flex flex-col items-start gap-2.5 lg:flex-row lg:items-center lg:gap-4">
          <Button
            type="submit"
            label={sending ? form.sendingLabel : form.submitLabel}
            disabled={sending}
            {...trackClick('contato', 'formulario')}
          />
          <p className="text-caption text-text-secondary">{form.note}</p>
        </div>
        <div aria-live="polite">
          {status === 'error' && (
            <p className="mt-4 text-body-s text-text-warning">
              {form.errorBefore}
              <a href={`mailto:${site.email}`} {...trackClick('email', 'formulario')} className="rounded-sm underline">
                {site.email}
              </a>
              {form.errorAfter}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
