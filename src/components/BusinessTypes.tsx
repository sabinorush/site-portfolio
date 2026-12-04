import { useLang } from '../context/LanguageContext'
import { businessTypes } from '../data/content'
import { Marquee } from '@/components/ui/marquee'

export default function BusinessTypes() {
  const { t, l } = useLang()

  return (
    <section aria-label={t('Para quem', 'Who it is for')} className="border-y border-border/40 bg-card/30 py-8">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {t('Feito para empresas como', 'Built for companies like')}
      </p>
      <div className="relative mt-5">
        <Marquee pauseOnHover className="[--duration:35s]">
          {businessTypes.map(type => (
            <span
              key={type.pt}
              className="mx-3 whitespace-nowrap rounded-full border border-border/60 px-4 py-1.5 text-sm text-foreground/80"
            >
              {l(type)}
            </span>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background" />
      </div>
    </section>
  )
}
