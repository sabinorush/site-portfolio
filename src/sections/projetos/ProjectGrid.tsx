import type { MouseEvent, ReactNode } from 'react'
import { motion } from 'motion/react'
import { projects, projetosCopy } from '@/data/projetos'
import { sectionIds } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { prefillContact, type ProjectSlug } from '@/lib/page-events'
import { ProjectPreview } from './previews'

type GridProps = {
  order: readonly ProjectSlug[]
  onSelect: (slug: ProjectSlug) => void
  // Fades a card in when it takes a new slot; off on first render and with reduced motion.
  animate: boolean
}

// The button stretches over its card, so the whole card is one focus stop and one click target.
const stretched =
  'after:absolute after:inset-0 after:rounded-md after:content-[""] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-border-accent'

function Slot({ animate, className, children }: { animate: boolean; className: string; children: ReactNode }) {
  return (
    <motion.li
      className={className}
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.li>
  )
}

// Figma "Project Card" (desktop grid): the preview, the project's line and "Ver projeto →".
function ProjectCard({ slug, onSelect, animate }: { slug: ProjectSlug; onSelect: GridProps['onSelect']; animate: boolean }) {
  const { meta, card } = projects[slug]
  return (
    <Slot animate={animate} className="group relative flex w-93 flex-col gap-4">
      <ProjectPreview slug={slug} />
      <div className="flex flex-col gap-1.5">
        <p className="text-mono-s text-text-on-light-secondary">{meta}</p>
        <h4 className="text-project-card text-text-inverse">{card.title}</h4>
        <p className="min-h-[70px] text-body-s text-text-on-light-secondary">{card.description}</p>
        <div className="pt-1.5">
          <button
            type="button"
            aria-label={`${projetosCopy.cardAction} ${card.title}`}
            onClick={() => onSelect(slug)}
            className={`cursor-pointer text-body-s-medium text-text-inverse underline-offset-4 group-hover:underline ${stretched}`}
          >
            {projetosCopy.cardLink}
          </button>
        </div>
      </div>
    </Slot>
  )
}

// Figma mobile list row: a small preview, the project's line and a chevron.
function ProjectRow({ slug, onSelect, animate }: { slug: ProjectSlug; onSelect: GridProps['onSelect']; animate: boolean }) {
  const { meta, card } = projects[slug]
  return (
    <Slot animate={animate} className="relative flex items-center gap-3.5 py-3.5">
      <ProjectPreview slug={slug} scale={0.32} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-mono-s text-text-on-light-secondary">{meta}</p>
        <h4 className="text-project-card-mobile text-text-inverse">{card.title}</h4>
      </div>
      <button
        type="button"
        aria-label={`${projetosCopy.cardAction} ${card.title}`}
        onClick={() => onSelect(slug)}
        className={`w-2 shrink-0 cursor-pointer text-[22px]/none text-text-on-light-secondary ${stretched}`}
      >
        <span aria-hidden="true">›</span>
      </button>
    </Slot>
  )
}

// Figma "Contato" cell: closes the grid with a call to the contact form.
function ContactCell() {
  const { contact } = projetosCopy
  const talkAboutProject = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    prefillContact(contact.subject)
  }
  return (
    <div className="flex flex-col justify-end gap-4 self-stretch rounded-xl border border-dashed border-(--projetos-line-strong) p-8 lg:w-93">
      <h4 className="text-heading-group-mobile text-text-inverse lg:text-heading-group">{contact.title}</h4>
      <p className="text-body-s text-text-on-light-secondary">{contact.text}</p>
      <div>
        <a
          href={`#${sectionIds.contato}`}
          onClick={talkAboutProject}
          className="inline-flex rounded-md bg-bg-page px-5 py-3 text-body-m-medium text-text-primary transition-opacity hover:opacity-90"
          {...trackClick('contato', 'projetos-grade')}
        >
          {contact.action}
        </a>
      </div>
    </div>
  )
}

// Desktop: three columns, the contact cell in the last slot.
export function ProjectGrid({ order, onSelect, animate }: GridProps) {
  return (
    <div className="hidden lg:grid lg:grid-cols-[repeat(3,372px)] lg:gap-x-8 lg:gap-y-14">
      <ul className="contents">
        {order.map((slug) => (
          <ProjectCard key={slug} slug={slug} onSelect={onSelect} animate={animate} />
        ))}
      </ul>
      <ContactCell />
    </div>
  )
}

// Mobile: one row per project, separated by lines, then the contact cell.
export function ProjectList({ order, onSelect, animate }: GridProps) {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <ul className="divide-y divide-(--projetos-line-strong) border-y border-(--projetos-line-strong)">
        {order.map((slug) => (
          <ProjectRow key={slug} slug={slug} onSelect={onSelect} animate={animate} />
        ))}
      </ul>
      <ContactCell />
    </div>
  )
}
