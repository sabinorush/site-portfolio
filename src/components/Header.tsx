import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { whatsappMessages } from '../data/content'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { WhatsAppButton } from './WhatsAppButton'
import { Logo } from './Logo'
import { Menu } from 'lucide-react'

export default function Header() {
  const { lang, toggle, t, l } = useLang()
  const [open, setOpen] = useState(false)

  const navItems = [
    { href: '#exemplos', label: t('Exemplos', 'Examples') },
    { href: '#servicos', label: t('Serviços', 'Services') },
    { href: '#como-funciona', label: t('Como funciona', 'How it works') },
    { href: '#sobre-mim', label: t('Sobre', 'About') },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <>
      <ScrollProgress className="h-[2px] bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />
      <header className="fixed top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#inicio" aria-label="Sabino Software">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navItems.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-emerald-400"
              >
                {item.label}
              </a>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={toggle}
              aria-label={t('Switch to English', 'Mudar para português')}
              className="border-emerald-500/30 hover:border-emerald-400 hover:text-emerald-400"
            >
              {lang === 'pt' ? 'EN' : 'PT'}
            </Button>
            <WhatsAppButton message={l(whatsappMessages.generic)} className="px-4 py-2">
              {t('Fale comigo', 'Talk to me')}
            </WhatsAppButton>
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label={t('Abrir menu', 'Open menu')}
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent className="bg-background/95 backdrop-blur-xl border-border">
              <nav className="flex flex-col gap-6 mt-8 px-4">
                {navItems.map(item => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-muted-foreground hover:text-emerald-400 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <Button variant="outline" size="sm" onClick={toggle} className="w-fit border-emerald-500/30">
                  {lang === 'pt' ? 'EN' : 'PT'}
                </Button>
                <WhatsAppButton message={l(whatsappMessages.generic)}>
                  {t('Fale comigo no WhatsApp', 'Message me on WhatsApp')}
                </WhatsAppButton>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  )
}
