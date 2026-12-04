import { useLang } from '../context/LanguageContext'
import { heroChat, whatsappMessages } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { Particles } from '@/components/ui/particles'
import { AuroraText } from '@/components/ui/aurora-text'
import { WhatsAppButton } from './WhatsAppButton'
import { ChatDemo } from './ChatDemo'
import { ArrowDown, Check } from 'lucide-react'

export default function Hero() {
  const { t, l } = useLang()

  const promises = [
    t('Site no ar e aparecendo no Google', 'Your site live and on Google'),
    t('Clientes respondidos 24h no WhatsApp', 'Customers answered 24/7 on WhatsApp'),
    t('Leads caindo sozinhos no seu CRM', 'Leads landing in your CRM on their own'),
  ]

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <Particles className="absolute inset-0" quantity={60} color="#059669" size={0.5} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <BlurFade delay={0.2} inView>
              <h1 className="text-4xl md:text-[3.5rem] font-black tracking-tight leading-[1.08]">
                {t('Sites, ', 'Websites, ')}
                <AuroraText colors={['#34D399', '#14B8A6', '#059669', '#2DD4BF', '#10B981']} speed={1.5}>
                  {t('agentes de IA', 'AI agents')}
                </AuroraText>{' '}
                {t('e sistemas que trabalham pela sua empresa', 'and software that work for your company')}
              </h1>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t(
                  'Sou Gustavo Sabino, desenvolvedor de software. Ajudo pequenas e médias empresas a vender mais e atender melhor: sites que aparecem no Google, agentes de IA no WhatsApp e sistemas integrados ao seu CRM.',
                  "I'm Gustavo Sabino, a software developer. I help small and medium businesses sell more and serve better: websites that rank on Google, AI agents on WhatsApp and software connected to your CRM.",
                )}
              </p>
            </BlurFade>

            <BlurFade delay={0.4} inView>
              <ul className="mt-6 space-y-2 max-w-xl mx-auto lg:mx-0 text-left w-fit">
                {promises.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground/90">
                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </BlurFade>

            <BlurFade delay={0.5} inView>
              <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                <WhatsAppButton message={l(whatsappMessages.generic)}>
                  {t('Pedir orçamento grátis', 'Get a free quote')}
                </WhatsAppButton>
                <a
                  href="#exemplos"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-emerald-400 hover:text-emerald-400"
                >
                  {t('Ver exemplos', 'See examples')}
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.35} inView className="w-full max-w-sm">
            <ChatDemo script={heroChat} />
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
