import { useLang } from '../context/LanguageContext'
import { steps } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { SectionHeading } from './SectionHeading'

export default function Process() {
  const { t, l } = useLang()

  return (
    <section id="como-funciona" className="scroll-mt-16 py-24 bg-card/30 border-y border-border/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t('Como funciona', 'How it works')}
          title={t('Do primeiro “oi” ao projeto no ar', 'From the first “hi” to going live')}
        />
        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <BlurFade key={step.title.pt} delay={0.15 + i * 0.1} inView>
              <li className="relative">
                <span className="text-5xl font-black text-emerald-500/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold text-foreground">{l(step.title)}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{l(step.text)}</p>
              </li>
            </BlurFade>
          ))}
        </ol>
      </div>
    </section>
  )
}
