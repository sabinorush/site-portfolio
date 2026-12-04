import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'

type Props = {
  message: string
  children: React.ReactNode
  variant?: 'solid' | 'outline'
  className?: string
}

export function WhatsAppButton({ message, children, variant = 'solid', className }: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all',
        variant === 'solid'
          ? 'bg-emerald-600 text-white hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25'
          : 'border border-border text-foreground hover:border-emerald-400 hover:text-emerald-400',
        className,
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {children}
    </a>
  )
}
