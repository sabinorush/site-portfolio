import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type NavLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  label: string
  href: string
}

// Figma "Nav Link" (2:28): text link of the header.
export function NavLink({ label, href, className, ...rest }: NavLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex shrink-0 whitespace-nowrap rounded-sm p-2 text-body-s text-text-secondary transition-colors hover:text-text-primary',
        className,
      )}
      {...rest}
    >
      {label}
    </a>
  )
}
