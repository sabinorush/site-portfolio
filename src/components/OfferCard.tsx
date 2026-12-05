import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type OfferCardContent = {
  title: ReactNode
  body: ReactNode
  /** Mono line with the flow, e.g. "formulário → webhook → CRM". */
  chain: ReactNode
  /** Call to action at the bottom, e.g. "Ver solução →". */
  action: ReactNode
  className?: string
}

type OfferCardButtonProps = OfferCardContent &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof OfferCardContent | 'children'> & { href?: undefined }
type OfferCardLinkProps = OfferCardContent &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof OfferCardContent | 'children'> & { href: string }

export type OfferCardProps = OfferCardButtonProps | OfferCardLinkProps

const card =
  'group flex w-full cursor-pointer flex-col items-start gap-3 rounded-lg border border-border-default bg-bg-surface p-5.5 text-left break-words transition-colors duration-200 hover:border-border-strong hover:bg-bg-raised focus-visible:border-border-accent'

// Only phrasing content (spans), so it stays valid inside a <button>.
function CardContent({ title, body, chain, action }: Omit<OfferCardContent, 'className'>) {
  return (
    <>
      <span className="block w-full text-heading-card text-text-primary">{title}</span>
      <span className="block w-full text-body-s text-text-secondary">{body}</span>
      <span className="block w-full text-mono-s text-text-accent">{chain}</span>
      <span className="block w-full text-body-s-medium text-text-primary transition-colors duration-200 group-hover:text-text-accent">
        {action}
      </span>
    </>
  )
}

/*
  Custom-system format card (Figma "Offer Card" 6:59). The whole card is the hit area: a <button> by default
  (pass onClick, e.g. to switch the solution a section shows, and aria-pressed if it reflects the current one),
  or a link when given href.
*/
export function OfferCard(props: OfferCardProps) {
  if (props.href !== undefined) {
    const { title, body, chain, action, className, ...anchor } = props
    return (
      <a className={cn(card, className)} {...anchor}>
        <CardContent title={title} body={body} chain={chain} action={action} />
      </a>
    )
  }

  const { title, body, chain, action, className, type = 'button', ...button } = props
  return (
    <button type={type} className={cn(card, className)} {...button}>
      <CardContent title={title} body={body} chain={chain} action={action} />
    </button>
  )
}
