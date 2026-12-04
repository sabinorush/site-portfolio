import { useLang } from '../context/LanguageContext'
import { faq } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { SectionHeading } from './SectionHeading'
import { Plus } from 'lucide-react'

export default function Faq() {
  const { t, l } = useLang()

  return (
    <section id="faq" className="scroll-mt-16 py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="FAQ" title={t('Perguntas frequentes', 'Frequently asked questions')} center />
        <BlurFade delay={0.2} inView>
          <div className="mt-10 divide-y divide-border/60 border-y border-border/60">
            {faq.map(item => (
              <details key={item.q.pt} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {l(item.q)}
                  <Plus className="h-4 w-4 shrink-0 text-emerald-400 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{l(item.a)}</p>
              </details>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
