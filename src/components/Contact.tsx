import { useLang } from '../context/LanguageContext'
import { EMAIL, whatsappMessages } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { RetroGrid } from '@/components/ui/retro-grid'
import { WhatsAppButton } from './WhatsAppButton'

export default function Contact() {
  const { t, l } = useLang()

  return (
    <section id="contato" className="relative scroll-mt-16 py-28 overflow-hidden">
      <RetroGrid className="opacity-30" darkLineColor="#059669" lightLineColor="#059669" angle={65} />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <BlurFade delay={0.1} inView>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            {t('Vamos colocar seu negócio para ', "Let's put your business to ")}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              {t('trabalhar por você?', 'work for you')}
            </span>
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            {t(
              'Me conta o que você precisa. Respondo pessoalmente e o orçamento é sem compromisso.',
              'Tell me what you need. I reply personally and the quote is free, no strings attached.',
            )}
          </p>
        </BlurFade>
        <BlurFade delay={0.2} inView>
          <div className="mt-8 flex flex-col items-center gap-4">
            <WhatsAppButton message={l(whatsappMessages.generic)} className="px-8 py-4 text-base">
              {t('Chamar no WhatsApp', 'Message me on WhatsApp')}
            </WhatsAppButton>
            <a href={`mailto:${EMAIL}`} className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
              {t('ou envie um e-mail para', 'or email')} {EMAIL}
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
