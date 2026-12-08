import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import closeIcon from '@/assets/hero/fechar.svg'
import { navLinks, site } from '@/data/site'
import { entryTransition } from '@/lib/entry'
import { cn } from '@/lib/utils'
import { Avatar } from './Avatar'
import { NavLink } from './NavLink'

const menuLabels = { open: 'Abrir menu', close: 'Fechar menu' } as const

// Figma "Header" (6:25; v2 94:752 desktop, 127:2590 mobile): sticky bar with photo, name and three text links.
// Below lg the links move into a full-screen menu behind a two-line button (Figma "Menu aberto · Mobile 390", 128:583).
// It is the first block of the entry animation (Figma "v2 · Entrada", 154:1957).
export function SiteHeader({ className }: { className?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion() ?? false

  // While the menu is open: no page scroll behind it, Escape closes it, and it closes if the window grows to lg.
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setMenuOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [menuOpen])

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={entryTransition(0)}
      className={cn('sticky top-0 z-40 bg-bg-page', className)}
    >
      <div className="flex items-center justify-between px-5 py-3.5 lg:px-18 lg:py-4">
        <a href="#" className="flex min-w-0 items-center gap-2.5 rounded-sm lg:flex-1" onClick={() => setMenuOpen(false)}>
          <Avatar src={site.photoUrl} alt="" size={32} />
          <span className="whitespace-nowrap text-body-m-medium text-text-primary">{site.name}</span>
        </a>

        <nav aria-label="Principal" className="hidden items-start gap-2.5 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? menuLabels.close : menuLabels.open}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-md lg:hidden"
        >
          {menuOpen ? (
            <img src={closeIcon} alt="" width={44} height={44} />
          ) : (
            <>
              <span className="h-[1.5px] w-5 rounded-[1px] bg-text-primary" />
              <span className="h-[1.5px] w-5 rounded-[1px] bg-text-primary" />
            </>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id={menuId}
          aria-label="Principal"
          className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-bg-page px-5 pt-6 lg:hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-border-default py-4.5 whitespace-nowrap"
                >
                  <span className="text-menu-link text-text-primary">{link.label}</span>
                  <span aria-hidden="true" className="text-[28px] leading-normal font-medium text-text-secondary">
                    ›
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </motion.header>
  )
}
