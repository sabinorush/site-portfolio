import { useLang } from '../context/LanguageContext'
import { integrations, services, type Service } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { BorderBeam } from '@/components/ui/border-beam'
import { DotPattern } from '@/components/ui/dot-pattern'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'
import { Bot, Check, Globe, LayoutDashboard, Plug } from 'lucide-react'

const icons = { Globe, Bot, Plug, LayoutDashboard } satisfies Record<Service['icon'], unknown>

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { t, l } = useLang()
  const Icon = icons[service.icon]

  return (
    <BlurFade delay={0.15 + index * 0.1} inView className="h-full">
      <MagicCard
        className="h-full rounded-xl bg-card"
        gradientFrom="#059669"
        gradientTo="#14B8A6"
        gradientColor="rgba(5, 150, 105, 0.08)"
      >
        <div className="relative flex h-full flex-col gap-5 p-7">
          {service.highlight && (
            <span className="absolute right-5 top-5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
              {t('Mais procurado', 'Most popular')}
            </span>
          )}
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/10">
            <Icon className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{l(service.title)}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{l(service.pitch)}</p>
          </div>
          <ul className="flex-1 space-y-2.5">
            {service.includes.map(item => (
              <li key={item.pt} className="flex items-start gap-2 text-sm text-foreground/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {l(item)}
              </li>
            ))}
          </ul>
          <WhatsAppButton
            message={l(service.whatsapp)}
            variant={service.highlight ? 'solid' : 'outline'}
            className="w-full"
          >
            {t('Pedir orçamento', 'Get a quote')}
          </WhatsAppButton>
          {service.highlight && (
            <BorderBeam size={80} duration={10} colorFrom="#059669" colorTo="#14B8A6" borderWidth={1} />
          )}
        </div>
      </MagicCard>
    </BlurFade>
  )
}

export default function Services() {
  const { t, l } = useLang()

  return (
    <section id="servicos" className="relative scroll-mt-16 py-24 overflow-hidden">
      <DotPattern className="absolute inset-0 opacity-[0.03] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t('Serviços', 'Services')}
          title={t('O que eu posso fazer pela sua empresa', 'What I can do for your company')}
          subtitle={t(
            'Comece por um serviço ou combine vários. Cada projeto é orçado conforme a necessidade da sua empresa.',
            'Start with one service or combine several. Each project is quoted to fit your company needs.',
          )}
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <ServiceCard key={service.icon} service={service} index={i} />
          ))}
        </div>

        <BlurFade delay={0.3} inView>
          <div className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-border/60 bg-card/40 px-6 py-5 md:flex-row md:justify-between">
            <p className="text-sm font-semibold text-foreground">
              {t('Conecto com as ferramentas que você já usa', 'I connect with the tools you already use')}
            </p>
            <ul className="flex flex-wrap justify-center gap-2">
              {integrations.map(tool => (
                <li
                  key={tool.pt}
                  className="rounded-full border border-border/60 px-3 py-1 text-xs text-foreground/80"
                >
                  {l(tool)}
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
