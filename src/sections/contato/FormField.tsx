import { useId } from 'react'
import { cn } from '@/lib/utils'

const controlClassName =
  'w-full rounded-md border border-border-default bg-bg-inset px-4 py-3.25 text-body-s text-text-primary transition-colors placeholder:text-text-secondary focus:border-border-accent'

type FormFieldProps = {
  label: string
  name: string
  placeholder: string
  type?: 'text' | 'email'
  autoComplete?: string
  multiline?: boolean
  className?: string
}

// Figma "Form Field" (94:17): label above an input. Multi line is the message textarea.
export function FormField({ label, name, placeholder, type = 'text', autoComplete, multiline = false, className }: FormFieldProps) {
  const id = useId()
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-body-s-medium text-text-primary">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          required
          className={cn(controlClassName, 'block h-19 resize-y lg:h-33')}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className={controlClassName}
        />
      )}
    </div>
  )
}
