import { Container } from '@/components/Container'
import { solutionsIntro } from '@/data/page'
import { sectionIds } from '@/data/site'

// Figma "Solutions Intro" (7:57 desktop, 11:35 mobile): title and description side by side on desktop, stacked on mobile.
export function SolutionsIntro() {
  return (
    <section
      id={sectionIds.solucoes}
      aria-labelledby="solucoes-titulo"
      className="pt-14 pb-12 lg:pt-24"
    >
      <Container className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-12">
        <h2 id="solucoes-titulo" className="text-display-h2-mobile text-text-primary lg:flex-1 lg:text-display-h2">
          {solutionsIntro.title}
        </h2>
        <p className="text-body-l text-text-secondary lg:flex-1">{solutionsIntro.description}</p>
      </Container>
    </section>
  )
}
