import { contato } from '@/data/contato'
import type { ContactSubject } from '@/lib/page-events'

type SubjectChipsProps = {
  value: ContactSubject | null
  onChange: (subject: ContactSubject) => void
}

// "Sobre o que é?": a radio group drawn as Figma "Question Chip" (2:18). The checked chip uses the accent colors.
export function SubjectChips({ value, onChange }: SubjectChipsProps) {
  const { subjectLabel, subjects } = contato.form
  return (
    <fieldset className="flex flex-col">
      <legend className="mb-3 text-body-s-medium text-text-primary">{subjectLabel}</legend>
      <div className="flex flex-wrap gap-2">
        {subjects.map((subject) => (
          <label
            key={subject.value}
            className="inline-flex h-11 cursor-pointer items-center whitespace-nowrap rounded-full border border-border-strong bg-bg-page px-4 text-body-s-medium text-text-primary transition-colors hover:border-border-accent hover:bg-bg-raised has-checked:border-border-accent has-checked:bg-bg-accent-subtle has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-border-accent"
          >
            <input
              type="radio"
              name="subject"
              value={subject.value}
              checked={value === subject.value}
              onChange={() => onChange(subject.value)}
              className="sr-only"
            />
            {subject.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
