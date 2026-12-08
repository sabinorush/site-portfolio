import { useId } from 'react'
import { Tag } from '@/components/Tag'
import type { ChipGroup } from '@/data/experiencia'

// Labelled group of Tag chips in the Experiência profile ("Stack principal", "Também uso").
export function ChipGroupList({ group }: { group: ChipGroup }) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-2.5">
      <h3 id={labelId} className="text-body-s text-text-secondary">
        {group.label}
      </h3>
      <ul aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {group.chips.map((chip) => (
          <li key={chip} className="flex">
            <Tag label={chip} />
          </li>
        ))}
      </ul>
    </div>
  )
}
