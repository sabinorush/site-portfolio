import { useLang } from '../context/LanguageContext'
import { differentials, hardSkills } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { Badge } from '@/components/ui/badge'
import { SectionHeading } from './SectionHeading'

export default function About() {
  const { t, l } = useLang()

  return (
    <section id="sobre-mim" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <BlurFade delay={0.1} inView className="mx-auto lg:mx-0">
            <div className="relative h-56 w-56 md:h-64 md:w-64 overflow-hidden rounded-2xl border-2 border-emerald-500/20">
              <img
                src="https://avatars.githubusercontent.com/u/57204754?v=4"
                alt="Gustavo Sabino"
                className="h-full w-full object-cover"
              />
              <BorderBeam size={80} duration={8} colorFrom="#059669" colorTo="#14B8A6" borderWidth={2} />
            </div>
          </BlurFade>

          <div className="flex-1">
            <SectionHeading
              eyebrow={t('Sobre mim', 'About me')}
              title={t('Quem vai cuidar do seu projeto', 'Who will take care of your project')}
            />
            <BlurFade delay={0.2} inView>
              <p className="mt-5 text-muted-foreground leading-relaxed max-w-2xl">
                {t(
                  'Sou desenvolvedor desde 2020, formado pela Faculdade de Tecnologia Impacta e especializado em back-end com Node.js, NestJS e TypeScript. Desenvolvo software sob medida para empresas: CRMs, painéis comerciais, atendimento no WhatsApp e automação de processos. Trago esse mesmo cuidado de engenharia para sites, agentes de IA e integrações de pequenas e médias empresas.',
                  'I have been a developer since 2020, graduated from Impacta College of Technology and specialized in back-end with Node.js, NestJS and TypeScript. I build custom software for companies: CRMs, sales dashboards, WhatsApp customer service and process automation. I bring the same engineering care to websites, AI agents and integrations for small and medium businesses.',
                )}
              </p>
            </BlurFade>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {differentials.map((item, i) => (
                <BlurFade key={item.title.pt} delay={0.25 + i * 0.08} inView>
                  <h3 className="font-bold text-foreground">{l(item.title)}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{l(item.text)}</p>
                </BlurFade>
              ))}
            </div>

            <BlurFade delay={0.4} inView>
              <div className="mt-10 flex flex-wrap gap-2">
                {hardSkills.map(skill => (
                  <Badge key={skill} variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    {skill}
                  </Badge>
                ))}
              </div>
            </BlurFade>

          </div>
        </div>
      </div>
    </section>
  )
}
