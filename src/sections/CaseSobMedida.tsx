import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '@/components/Container'
import { DecisionItem } from '@/components/DecisionItem'
import { SolutionTab } from '@/components/SolutionTab'
import { caseSobMedida, type SolutionId } from '@/data/case-sob-medida'
import { SolutionView } from './case-sob-medida/SolutionView'

/*
  Case "Sistema sob medida" (Figma 54:8 desktop, 54:148 mobile): an opening with the section title, three promises
  and one tab per solution, then the open solution. A tab swaps the content in place. A card in "Outros sistemas",
  at the end of the solution, swaps it too, then scrolls back to the top of the section and moves focus to the new
  solution title. Those cards list the solutions already seen first, most recent first, so the ones still to see
  are at the end; the tabs keep their order so nothing moves under the pointer.
*/
export function CaseSobMedida() {
  const { intro, solutions, defaultSolution, othersTitle, offerAction } = caseSobMedida
  const baseId = useId()
  const titleId = `${baseId}-titulo`
  const headingId = `${baseId}-solucao`
  const panelId = `${baseId}-painel`
  const tabId = (id: SolutionId) => `${baseId}-aba-${id}`
  const [currentId, setCurrentId] = useState<SolutionId>(defaultSolution)
  // Solutions opened so far, most recent first; the open one is always the first.
  const [seen, setSeen] = useState<SolutionId[]>([defaultSolution])
  const [switched, setSwitched] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const pendingFocus = useRef(false)
  const reduceMotion = useReducedMotion()

  const solution = solutions.find((s) => s.id === currentId) ?? solutions[0]
  const byId = (id: SolutionId) => solutions.find((s) => s.id === id)
  const others = [
    ...seen.slice(1).flatMap((id) => byId(id) ?? []),
    ...solutions.filter((s) => !seen.includes(s.id)),
  ]

  function select(id: SolutionId) {
    setCurrentId(id)
    setSeen((previous) => [id, ...previous.filter((seenId) => seenId !== id)])
    setSwitched(true)
  }

  function selectFromCard(id: SolutionId) {
    select(id)
    pendingFocus.current = true
  }

  // Arrow keys, Home and End move between tabs and open the solution of the tab they land on.
  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = solutions.findIndex((s) => s.id === solution.id)
    const last = solutions.length - 1
    const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: last }[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = solutions[(target + solutions.length) % solutions.length]
    select(next.id)
    document.getElementById(tabId(next.id))?.focus()
  }

  useEffect(() => {
    if (!pendingFocus.current) return
    pendingFocus.current = false
    const section = sectionRef.current
    if (!section) return
    section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    // CaseHeader gives the heading tabIndex -1: it takes focus from script but stays out of the tab order.
    document.getElementById(headingId)?.focus({ preventScroll: true })
  }, [currentId, reduceMotion, headingId])

  return (
    <section ref={sectionRef} aria-labelledby={titleId} className="border-t border-border-default py-14 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 pb-14 lg:gap-8">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-12">
            <h2 id={titleId} className="text-display-h2-mobile text-text-primary lg:flex-1 lg:text-display-h2">
              {intro.title}
            </h2>
            <p className="text-body-l text-text-secondary lg:flex-1">{intro.description}</p>
          </div>

          <ul className="flex flex-col gap-3.5 border-y border-border-default py-5 lg:flex-row lg:gap-5">
            {intro.promises.map((promise) => (
              <DecisionItem key={promise.point} as="li" point={promise.point} reason={promise.reason} className="lg:flex-1" />
            ))}
          </ul>

          <div className="flex flex-col gap-2.5">
            <p className="text-caption text-text-secondary">{intro.tabsLabel}</p>
            <div role="tablist" aria-label={intro.tabsName} onKeyDown={onTabKeyDown} className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
              {solutions.map((s) => (
                <SolutionTab
                  key={s.id}
                  id={tabId(s.id)}
                  label={s.offer.title}
                  chain={s.offer.chain}
                  selected={s.id === solution.id}
                  aria-controls={panelId}
                  onClick={() => select(s.id)}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          key={solution.id}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(solution.id)}
          initial={switched && !reduceMotion ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <SolutionView
            solution={solution}
            others={others}
            othersTitle={othersTitle}
            offerAction={offerAction}
            onSelect={selectFromCard}
            headingId={headingId}
          />
        </motion.div>
      </Container>
    </section>
  )
}
