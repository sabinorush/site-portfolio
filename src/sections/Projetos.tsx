import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gridOrder, projetosCopy, projetosGridId } from '@/data/projetos'
import { sectionIds } from '@/data/site'
import { onSelectProject, type ProjectSlug } from '@/lib/page-events'
import { Highlight } from './projetos/Highlight'
import { ProjectGrid, ProjectList } from './projetos/ProjectGrid'

type Selection = { active: ProjectSlug; order: readonly ProjectSlug[] }

// The chosen project goes to the highlight and the one that was there takes its slot in the grid.
function swap(selection: Selection, slug: ProjectSlug): Selection {
  if (slug === selection.active) return selection
  return { active: slug, order: selection.order.map((other) => (other === slug ? selection.active : other)) }
}

/*
  Figma "Projetos · faixa clara" (101:981 desktop, 127:1917 mobile): one project in the highlight with its
  journey on phones, the other five in a grid (a list on mobile) and a contact cell.
*/
export function Projetos() {
  const [selection, setSelection] = useState<Selection>({ active: 'loja', order: gridOrder })
  // Nothing fades on the first render; after a swap the new highlight and card fade in.
  const [swapped, setSwapped] = useState(false)
  const reduced = useReducedMotion() ?? false
  const highlightRef = useRef<HTMLDivElement>(null)
  const animate = swapped && !reduced

  const select = (slug: ProjectSlug) => {
    setSelection((current) => swap(current, slug))
    setSwapped(true)
  }

  // The hero chat picks a project; page-events already scrolls to the section.
  useEffect(
    () =>
      onSelectProject((slug) => {
        setSelection((current) => swap(current, slug))
        setSwapped(true)
      }),
    [],
  )

  const selectFromGrid = (slug: ProjectSlug) => {
    select(slug)
    highlightRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section id={sectionIds.projetos} className="bg-bg-inverse">
      <div className="secao-container flex flex-col gap-10 pt-16 pb-18 lg:gap-16 lg:py-30">
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 lg:w-170">
            <p className="text-eyebrow text-text-on-light-secondary">{projetosCopy.eyebrow}</p>
            <h2 className="text-display-section-mobile text-text-inverse lg:text-display-section">{projetosCopy.title}</h2>
          </div>
          <p className="text-body-l text-text-on-light-secondary lg:w-110">{projetosCopy.intro}</p>
        </header>

        <div ref={highlightRef}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selection.active}
              initial={animate ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={animate ? { opacity: 0, transition: { duration: 0.15 } } : undefined}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Highlight slug={selection.active} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div id={projetosGridId}>
          <ProjectGrid order={selection.order} onSelect={selectFromGrid} animate={animate} />
          <ProjectList order={selection.order} onSelect={selectFromGrid} animate={animate} />
        </div>
      </div>
    </section>
  )
}
