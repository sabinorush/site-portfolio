import arrow from '@/assets/flow-arrow.svg'
import { cn } from '@/lib/utils'

export type FlowConnectorOrientation = 'responsive' | 'horizontal' | 'vertical'

export type FlowConnectorProps = {
  /** responsive (default): points down below lg and right from lg up. */
  orientation?: FlowConnectorOrientation
  className?: string
}

// The outer box reserves the layout slot (34x12 across, 12x24 down); the inner line + arrow turns 90deg to point down.
const box: Record<FlowConnectorOrientation, string> = {
  horizontal: 'h-3 w-8.5',
  vertical: 'h-6 w-3',
  responsive: 'h-6 w-3 lg:h-3 lg:w-8.5',
}
const arrowRow: Record<FlowConnectorOrientation, string> = {
  horizontal: 'w-8.5',
  vertical: 'w-6 rotate-90',
  responsive: 'w-6 rotate-90 lg:w-8.5 lg:rotate-0',
}

// Arrow between two flow steps (Figma "Flow Connector" 3:14). Decorative, so hidden from assistive tech.
export function FlowConnector({ orientation = 'responsive', className }: FlowConnectorProps) {
  return (
    <div aria-hidden="true" className={cn('flex shrink-0 items-center justify-center', box[orientation], className)}>
      <div className={cn('flex shrink-0 items-center', arrowRow[orientation])}>
        <div className="h-px flex-1 bg-border-connector" />
        <img src={arrow} alt="" width={6} height={8} className="block shrink-0" />
      </div>
    </div>
  )
}
