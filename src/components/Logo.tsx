import { useId } from 'react'
import { cn } from '@/lib/utils'

export type LogoVariant = 'bubble' | 'flow' | 'prompt'

function Gradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399" />
        <stop offset="1" stopColor="#14B8A6" />
      </linearGradient>
    </defs>
  )
}

// Balão de conversa (agente) com </> dentro (site).
function BubbleMark({ gradient }: { gradient: string }) {
  return (
    <>
      <path
        d="M7 3h18a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H14l-6.5 5v-5H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z"
        fill={`url(#${gradient})`}
      />
      <path
        d="M11.5 9.5 7.5 14l4 4.5M20.5 9.5l4 4.5-4 4.5"
        stroke="#0B0F0E"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="16" cy="14" r="1.8" fill="#0B0F0E" />
    </>
  )
}

// Um "S" desenhado como fluxo de automação: linhas ligando nós.
function FlowMark({ gradient }: { gradient: string }) {
  return (
    <>
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#111715" stroke="#1F2A26" />
      <path
        d="M23 8.5H13a3.75 3.75 0 0 0 0 7.5h6a3.75 3.75 0 0 1 0 7.5H9"
        stroke={`url(#${gradient})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="23" cy="8.5" r="2.6" fill={`url(#${gradient})`} />
      <circle cx="16" cy="16" r="1.9" fill="#111715" stroke={`url(#${gradient})`} strokeWidth="1.6" />
      <circle cx="9" cy="23.5" r="2.6" fill={`url(#${gradient})`} />
    </>
  )
}

// Prompt de terminal (código) com uma faísca (IA).
function PromptMark({ gradient }: { gradient: string }) {
  return (
    <>
      <rect x="1" y="1" width="30" height="30" rx="8" fill={`url(#${gradient})`} />
      <path
        d="m7.5 11 5 5-5 5M15 22h7"
        stroke="#0B0F0E"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M23.5 4.5c.35 3 1.15 3.8 4 4.15-2.85.35-3.65 1.15-4 4.15-.35-3-1.15-3.8-4-4.15 2.85-.35 3.65-1.15 4-4.15z"
        fill="#0B0F0E"
      />
    </>
  )
}

const marks = { bubble: BubbleMark, flow: FlowMark, prompt: PromptMark }

export function LogoMark({ variant = 'bubble', className }: { variant?: LogoVariant; className?: string }) {
  const gradient = useId()
  const Mark = marks[variant]
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn('h-8 w-8 shrink-0', className)}>
      <Gradient id={gradient} />
      <Mark gradient={gradient} />
    </svg>
  )
}

export function Logo({ variant = 'bubble', className }: { variant?: LogoVariant; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark variant={variant} />
      <span className="text-lg leading-none tracking-tight">
        <span className="font-black text-foreground">Sabino</span>{' '}
        <span className="font-medium text-muted-foreground">Software</span>
      </span>
    </span>
  )
}
