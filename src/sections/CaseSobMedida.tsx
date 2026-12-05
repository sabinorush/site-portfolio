import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '@/components/Container'
import { caseSobMedida, type SolutionId } from '@/data/case-sob-medida'
import { SolutionView } from './case-sob-medida/SolutionView'

/*
  Case "Sistema sob medida": shows one of three solutions. Picking another one in "Outros sistemas" swaps the
  content, scrolls back to the top of the section and moves focus to the new title.
*/
export function CaseSobMedida() {
  const { solutions, defaultSolution, othersTitle, offerAction } = caseSobMedida
  const headingId = useId()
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
    // CaseHeader gives the h2 tabIndex -1: it takes focus from script but stays out of the tab order.
    document.getElementById(headingId)?.focus({ preventScroll: true })
  }, [currentId, reduceMotion, headingId])

  return (
    <section ref={sectionRef} aria-labelledby={headingId} className="border-t border-border-default py-14 lg:py-24">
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
            headingId={headingId}
          />
        </motion.div>
      </Container>
    </section>
  )
}
