import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Figma "Button" (2:6): 44px tall action. Primary is the main action of a section (one per section).
const buttonVariants = cva(
  'inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border px-5 text-body-s-medium transition-[color,background-color,opacity] disabled:pointer-events-none disabled:opacity-45',
  {
    variants: {
      variant: {
        primary: 'border-bg-inverse bg-bg-inverse text-text-inverse hover:opacity-90',
        secondary: 'border-border-strong bg-bg-surface text-text-primary hover:bg-bg-raised',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
)

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  label: ReactNode
  className?: string
}

type ButtonAsLink = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps | 'children'> & { href: string }

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps | 'children'> & { href?: undefined }

export type ButtonProps = ButtonAsLink | ButtonAsButton

// Renders an <a> when given href, a <button> otherwise.
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { label, variant, className, ...rest } = props
    return (
      <a className={cn(buttonVariants({ variant }), className)} {...rest}>
        {label}
      </a>
    )
  }
  const { label, variant, className, type = 'button', ...rest } = props
  return (
    <button type={type} className={cn(buttonVariants({ variant }), className)} {...rest}>
      {label}
    </button>
  )
}
