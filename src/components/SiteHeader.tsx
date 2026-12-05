import { navLinks, site } from '@/data/site'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { NavLink } from './NavLink'

// Figma "Header" (6:25): sticky bar with photo, name and three text links, no button.
// Mobile: brand above the links. Desktop (lg): brand left, links right, 72px side padding.
export function SiteHeader({ className }: { className?: string }) {
  return (
    <header className={cn('sticky top-0 z-40 bg-bg-page', className)}>
      <div className="flex flex-col items-start gap-1.5 p-4 lg:flex-row lg:items-center lg:px-18">
        <a href="#" className="flex min-w-0 items-center gap-2.5 rounded-sm lg:flex-1">
          <Avatar src={site.photoUrl} alt="" size={32} />
          <span className="whitespace-nowrap text-body-m-medium text-text-primary">{site.name}</span>
        </a>
        <nav aria-label="Principal" className="flex items-start gap-1 lg:gap-2.5">
          {navLinks.map((link) => (
            <NavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </nav>
      </div>
    </header>
  )
}
