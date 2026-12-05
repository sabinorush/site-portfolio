import { motion, useScroll, useTransform } from 'motion/react'
import { navLinks, site } from '@/data/site'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { NavLink } from './NavLink'

// Share of a screen height, before the end of the page, over which the photo and name fade out.
const BRAND_FADE_SCREENS = 0.6

// Figma "Header" (6:25): sticky bar with photo, name and three text links, no button.
// Mobile: brand above the links. Desktop (lg): brand left, links right, 72px side padding.
// At the end of the page the Contato card already shows the photo and name, so the brand fades out there;
// the links stay.
export function SiteHeader({ className }: { className?: string }) {
  const { scrollY } = useScroll()
  const brandOpacity = useTransform(scrollY, (y) => {
    const distanceToEnd = document.documentElement.scrollHeight - window.innerHeight - y
    return Math.min(1, Math.max(0, distanceToEnd / (window.innerHeight * BRAND_FADE_SCREENS)))
  })
  const brandPointerEvents = useTransform(brandOpacity, (opacity) => (opacity < 0.1 ? 'none' : 'auto'))

  return (
    <header className={cn('sticky top-0 z-40 bg-bg-page', className)}>
      <div className="flex flex-col items-start gap-1.5 p-4 lg:flex-row lg:items-center lg:px-18">
        <motion.a
          href="#"
          style={{ opacity: brandOpacity, pointerEvents: brandPointerEvents }}
          className="flex min-w-0 items-center gap-2.5 rounded-sm lg:flex-1"
        >
          <Avatar src={site.photoUrl} alt="" size={32} />
          <span className="whitespace-nowrap text-body-m-medium text-text-primary">{site.name}</span>
        </motion.a>
        <nav aria-label="Principal" className="flex items-start gap-1 lg:gap-2.5">
          {navLinks.map((link) => (
            <NavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </nav>
      </div>
    </header>
  )
}
