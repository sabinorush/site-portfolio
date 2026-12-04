import { Clock, Lock, MapPin, MessageCircle, Star } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { pizzeriaSite as site } from '../data/content'

// Mini site fictício dentro de uma janela de navegador, rolando sozinho.
export function SiteDemo() {
  const { t, l } = useLang()

  return (
    <figure className="w-full max-w-sm rounded-2xl border border-border/60 bg-card/80 shadow-2xl shadow-emerald-500/10">
      <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="ml-2 flex flex-1 items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          {site.domain}
        </div>
      </div>

      <div className="h-80 overflow-hidden bg-[#FFF8F0] text-[#2B1A12]">
        <div className="animate-site-scroll motion-reduce:animate-none">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-serif text-sm font-bold italic text-[#B4361F]">{site.name}</span>
            <span className="text-[10px] text-[#2B1A12]/60">
              {t('Cardápio · Contato', 'Menu · Contact')}
            </span>
          </div>

          <div className="mx-3 rounded-xl bg-gradient-to-br from-[#B4361F] to-[#E07A2D] px-4 py-6 text-white">
            <p className="font-serif text-lg font-bold leading-tight">{l(site.tagline)}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#B4361F]">
              <MessageCircle className="h-3.5 w-3.5" />
              {t('Pedir pelo WhatsApp', 'Order on WhatsApp')}
            </span>
          </div>

          <div className="flex items-center gap-1 px-4 pt-3 text-xs text-[#2B1A12]/70">
            {[0, 1, 2, 3, 4].map(i => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-1">{t('Avaliações no Google', 'Google reviews')}</span>
          </div>

          <div className="px-4 pt-4">
            <p className="font-serif text-base font-bold">{t('Cardápio', 'Menu')}</p>
            <ul className="mt-2 divide-y divide-[#2B1A12]/10 text-sm">
              {site.menu.map(item => (
                <li key={item.name} className="flex justify-between py-2">
                  <span>{item.name}</span>
                  <span className="font-semibold text-[#B4361F]">{l(item.price)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5 px-4 pt-3 text-xs">
            <p className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#B4361F]" />
              {l(site.hours)}
            </p>
            <p className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B4361F]" />
              {site.address}
            </p>
          </div>

          <div className="relative mx-3 mt-3 mb-4 h-24 overflow-hidden rounded-xl bg-[#EDE3D6] [background-image:linear-gradient(#d9cbb9_1px,transparent_1px),linear-gradient(90deg,#d9cbb9_1px,transparent_1px)] [background-size:18px_18px]">
            <MapPin className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-full fill-[#B4361F] text-[#FFF8F0]" />
          </div>
        </div>
      </div>

      <figcaption className="border-t border-border/60 px-4 py-2 text-center text-xs text-muted-foreground">
        {t('Exemplo de site para restaurante', 'Example website for a restaurant')}
      </figcaption>
    </figure>
  )
}
