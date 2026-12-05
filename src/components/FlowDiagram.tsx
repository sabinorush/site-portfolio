import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'
import { FlowConnector } from './FlowConnector'
import { FlowNode, type FlowNodeProps } from './FlowNode'

export type FlowDiagramProps = Omit<ComponentPropsWithoutRef<'ol'>, 'children'> & {
  nodes: FlowNodeProps[]
}

/*
  A row of flow steps joined by arrows. Below lg: full-width steps stacked, with a 24px downward arrow and 4px
  around it. From lg: equal-width steps side by side with 34px arrows between them.
  Each arrow sits in the list gap, absolutely positioned inside its step's <li>, so the <ol> holds only the steps.
*/
export function FlowDiagram({ nodes, className, ...rest }: FlowDiagramProps) {
  return (
    <ol className={cn('flex flex-col gap-8 lg:flex-row lg:gap-8.5', className)} {...rest}>
      {nodes.map((node, i) => (
        <li key={i} className="relative flex lg:min-w-0 lg:flex-1">
          <FlowNode {...node} className={cn('w-full', node.className)} />
          {i < nodes.length - 1 && (
            <FlowConnector className="absolute top-full left-1/2 mt-1 -translate-x-1/2 lg:top-1/2 lg:left-full lg:mt-0 lg:translate-x-0 lg:-translate-y-1/2" />
          )}
        </li>
      ))}
    </ol>
  )
}
