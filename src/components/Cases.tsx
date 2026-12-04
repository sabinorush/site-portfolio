import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from 'motion/react'
import { useLang } from '../context/LanguageContext'
import { cases, clinicChat, type CaseStudy } from '../data/content'
import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'
import { ChatDemo } from './ChatDemo'
import { SiteDemo } from './SiteDemo'
import { FlowDemo } from './FlowDemo'
import { CrmDemo } from './CrmDemo'
import { DashboardDemo } from './DashboardDemo'
import { Bot, Check, ChevronLeft, ChevronRight, Globe, Hand, LayoutDashboard, Pause, Play, Plug, Workflow } from 'lucide-react'

const icons = { clinic: Bot, pizzeria: Globe, crm: Plug, dashboard: LayoutDashboard, delivery: Workflow } satisfies Record<CaseStudy['id'], unknown>

const SWIPE_PX = 80
const SLIDE_PX = 60
const AUTOPLAY_MS = 12000

function Demo({ id }: { id: CaseStudy['id'] }) {
  if (id === 'clinic') return <ChatDemo script={clinicChat} />
  if (id === 'pizzeria') return <SiteDemo />
  if (id === 'crm') return <CrmDemo />
  if (id === 'dashboard') return <DashboardDemo />
  return <FlowDemo />
}

function ArrowButton({ direction, label, onClick, className }: { direction: 'prev' | 'next'; label: string; onClick: () => void; className?: string }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/60 bg-card text-foreground shadow-lg transition-colors hover:border-emerald-500/60 hover:text-emerald-400',
        className,
      )}
    >
      <Icon className="h-5 w-5" />
    </button>
  )
}

export default function Cases() {
  const { t, l } = useLang()
  const reduceMotion = useReducedMotion()
  const [[index, direction], setPage] = useState<[number, number]>([0, 0])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [swiped, setSwiped] = useState(false)
  const regionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(regionRef, { amount: 0.15 })
  const autoplay = !reduceMotion && !stopped
  const running = autoplay && inView && !hovered && !focused && !dragging
  const active = cases[index]
  const ActiveIcon = icons[active.id]
  const total = cases.length

  const go = (target: number, dir: number) => setPage([(target + total) % total, dir])
  const prev = () => go(index - 1, -1)
  const next = () => go(index + 1, 1)
  const onPointerEnter = (e: PointerEvent) => e.pointerType === 'mouse' && setHovered(true)

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setDragging(false)
    if (Math.abs(info.offset.x) < SWIPE_PX) return
    setSwiped(true)
    if (info.offset.x < 0) next()
    else prev()
  }

  const offset = reduceMotion ? 0 : SLIDE_PX
  const variants = {
    enter: (dir: number) => ({ x: dir * offset, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -offset, opacity: 0 }),
  }

  const prevLabel = t('Exemplo anterior', 'Previous example')
  const nextLabel = t('Próximo exemplo', 'Next example')

  return (
    <section id="exemplos" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t('Exemplos', 'Examples')}
          title={t('Veja como funciona na prática', 'See how it works in practice')}
          subtitle={t(
            'Projetos de demonstração do que eu construo. Os negócios são fictícios, as soluções são reais e podem ser adaptadas ao seu.',
            'Demo projects showing what I build. The businesses are fictional; the solutions are real and can be adapted to yours.',
          )}
        />

        <BlurFade delay={0.15} inView>
          <div
            role="region"
            aria-roledescription={t('carrossel', 'carousel')}
            aria-label={t('Exemplos de projetos', 'Project examples')}
            ref={regionRef}
            onKeyDown={onKeyDown}
            onPointerEnter={onPointerEnter}
            onPointerLeave={() => setHovered(false)}
            onFocus={e => e.target.matches(':focus-visible') && setFocused(true)}
            onBlur={e => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
            className="relative mt-10"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground lg:hidden">
              <motion.span
                animate={{ opacity: swiped ? 0 : 1 }}
                className="flex items-center gap-2"
                aria-hidden="true"
              >
                <motion.span
                  animate={reduceMotion || swiped ? undefined : { x: [0, -6, 6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
                  className="flex"
                >
                  <Hand className="h-4 w-4 text-emerald-400" />
                </motion.span>
                {t('Deslize para ver outros exemplos', 'Swipe to see more examples')}
              </motion.span>
              <span className="font-semibold tabular-nums text-foreground">
                {index + 1} / {total}
              </span>
            </div>

            <div
              aria-live={running ? 'off' : 'polite'}
              className="overflow-hidden rounded-2xl border border-border/60 bg-card/30"
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={active.id}
                  role="group"
                  aria-roledescription={t('slide', 'slide')}
                  aria-label={`${index + 1} ${t('de', 'of')} ${total}: ${l(active.segment)}`}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragStart={() => setDragging(true)}
                  onDragEnd={onDragEnd}
                  className="grid cursor-grab grid-cols-1 items-center gap-10 p-4 active:cursor-grabbing sm:p-6 md:p-10 lg:grid-cols-2 lg:px-16"
                >
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      <ActiveIcon className="h-4 w-4" />
                      {l(active.service)}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">{l(active.segment)}</p>
                    <h3 className="mt-1 text-2xl font-black text-foreground">{active.business}</h3>

                    <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {t('O problema', 'The problem')}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{l(active.problem)}</p>

                    <h4 className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {t('A solução', 'The solution')}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{l(active.solution)}</p>

                    <ul className="mt-5 space-y-2">
                      {active.features.map(feature => (
                        <li key={feature.pt} className="flex items-start gap-2 text-sm text-foreground/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          {l(feature)}
                        </li>
                      ))}
                    </ul>

                    <WhatsAppButton message={l(active.whatsapp)} className="mt-8">
                      {t('Quero algo assim', 'I want something like this')}
                    </WhatsAppButton>
                  </div>

                  <div className="flex justify-center">
                    <Demo id={active.id} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <ArrowButton direction="prev" label={prevLabel} onClick={prev} className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:flex" />
            <ArrowButton direction="next" label={nextLabel} onClick={next} className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:flex" />

            <div className="mt-6 flex items-center justify-center gap-4">
              <ArrowButton direction="prev" label={prevLabel} onClick={prev} className="lg:hidden" />
              <div className="flex items-center">
                {cases.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${l(item.service)}: ${l(item.segment)}`}
                    aria-current={i === index}
                    onClick={() => go(i, i > index ? 1 : -1)}
                    className="flex h-10 items-center px-1"
                  >
                    <span
                      className={cn(
                        'relative block h-2 overflow-hidden rounded-full transition-all',
                        i === index ? 'w-8 bg-emerald-500/30' : 'w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70',
                      )}
                    >
                      {i === index && (
                        <span
                          key={index}
                          onAnimationEnd={next}
                          style={{ '--duration': `${AUTOPLAY_MS}ms`, animationPlayState: running ? 'running' : 'paused' } as CSSProperties}
                          className={cn(
                            'absolute inset-0 origin-left rounded-full bg-emerald-500',
                            autoplay && 'animate-carousel-progress',
                          )}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <ArrowButton direction="next" label={nextLabel} onClick={next} className="lg:hidden" />
              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setStopped(!stopped)}
                  aria-label={stopped ? t('Retomar troca automática', 'Resume autoplay') : t('Pausar troca automática', 'Pause autoplay')}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                >
                  {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              )}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
