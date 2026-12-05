import { useId, type ReactNode } from 'react'

// Labelled group of Tag chips in the Experiência profile ("Stack principal", "Também uso"). Children are <li>.
export function ChipGroupList({ label, children }: { label: string; children: ReactNode }) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-2.5">
      <h3 id={labelId} className="text-body-s text-text-secondary">
        {label}
      </h3>
      <ul aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {children}
      </ul>
    </div>
  )
}
