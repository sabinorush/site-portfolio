import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '@/components/Container'
import { caseSobMedida, type SolutionId } from '@/data/case-sob-medida'
import { SolutionView } from './case-sob-medida/SolutionView'

/*
  Case "Sistema sob medida": shows one of four solutions. Picking another one in "Outros sistemas" swaps the
  content, scrolls back to the top of the section and moves focus to the new title.
*/
export function CaseSobMedida() {
  const { solutions, defaultSolution, sectionLabel, othersTitle, offerAction } = caseSobMedida
  const [currentId, setCurrentId] = useState<SolutionId>(defaultSolution)
  const [switched, setSwitched] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const pendingFocus = useRef(false)
  const reduceMotion = useReducedMotion()

  const solution = solutions.find((s) => s.id === currentId) ?? solutions[0]
  const others = solutions.filter((s) => s.id !== solution.id)

  function select(id: SolutionId) {
    setCurrentId(id)
    setSwitched(true)
    pendingFocus.current = true
  }

  useEffect(() => {
    if (!pendingFocus.current) return
    pendingFocus.current = false
    const section = sectionRef.current
    if (!section) return
    section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    // CaseHeader renders the h2; it takes focus only from script, so it stays out of the tab order.
    const heading = section.querySelector('h2')
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
  }, [currentId, reduceMotion])

  return (
    <section ref={sectionRef} aria-label={sectionLabel} className="border-t border-border-default py-14 lg:py-24">
      <Container>
        <motion.div
          key={solution.id}
          initial={switched && !reduceMotion ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <SolutionView
            solution={solution}
            others={others}
            othersTitle={othersTitle}
            offerAction={offerAction}
            onSelect={select}
          />
        </motion.div>
      </Container>
    </section>
  )
}
