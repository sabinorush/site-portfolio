import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/Button'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { Tag } from '@/components/Tag'
import type { AnswerExtras as Extras, Shortcut } from '@/data/hero'
import { site } from '@/data/site'
import { trackClick } from '@/lib/analytics'
import { selectProject } from '@/lib/page-events'
import { ProjectPreview } from '../projetos/previews'

// The chat card shows the project thumbnail at 111.6 × 69.6 (Figma "Miniatura", 139:1856): 0.3 of its 372 × 232.
const THUMB_SCALE = 0.3

function Reveal({ delay, distance = 10, className, children }: { delay: number; distance?: number; className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Figma "Atalho · …" pill (139:1988): a link that scrolls to the part of the page the answer talks about.
function ShortcutPill({ shortcut }: { shortcut: Shortcut }) {
  return (
    <a
      href={shortcut.href}
      className="inline-flex shrink-0 items-center rounded-full border border-border-strong bg-bg-page px-3.5 py-1.75 text-body-s whitespace-nowrap text-text-primary transition-colors hover:border-border-accent hover:bg-bg-raised"
    >
      {shortcut.label}
    </a>
  )
}

// What comes under an agent answer (Figma "Agente · respostas com atalhos", 139:1975).
export function AnswerExtras({ extras, delay }: { extras: Extras; delay: number }) {
  switch (extras.kind) {
    case 'shortcuts':
      return (
        <Reveal delay={delay} className="flex flex-wrap gap-2 lg:w-105">
          {extras.shortcuts.map((shortcut) => (
            <ShortcutPill key={shortcut.href} shortcut={shortcut} />
          ))}
        </Reveal>
      )

    case 'tags':
      return (
        <Reveal delay={delay} className="flex flex-col items-start gap-2">
          <div className="flex flex-wrap gap-2">
            {extras.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
          <ShortcutPill shortcut={extras.shortcut} />
        </Reveal>
      )

    case 'project':
      return (
        <>
          <Reveal delay={delay} className="w-full lg:w-105">
            <button
              type="button"
              onClick={() => selectProject(extras.project)}
              className="flex w-full items-center gap-3.5 rounded-[12px] border border-border-strong bg-bg-raised py-2.5 pr-3.5 pl-2.5 text-left transition-colors hover:border-border-accent"
            >
              <ProjectPreview slug={extras.project} scale={THUMB_SCALE} />
              <span className="flex min-w-0 flex-1 flex-col gap-0.75">
                <span className="text-mono-s text-text-secondary">{extras.eyebrow}</span>
                <span className="text-body-s-medium text-text-primary">{extras.title}</span>
                <span className="text-caption text-text-accent">{extras.cta}</span>
              </span>
            </button>
          </Reveal>
          <Reveal delay={delay + 0.25} distance={0}>
            <a href={extras.more.href} className="text-caption whitespace-nowrap text-text-accent hover:underline">
              {extras.more.label}
            </a>
          </Reveal>
        </>
      )

    case 'contact':
      return (
        <Reveal delay={delay} className="flex flex-wrap gap-2 lg:w-105">
          <Button label={extras.message.label} href={extras.message.href} {...trackClick('contato', 'agente')} />
          <CopyEmailButton
            email={site.email}
            label={extras.copyEmail.label}
            copiedLabel={extras.copyEmail.copied}
            copiedAnnouncement={extras.copyEmail.announcement}
            failedAnnouncement={extras.copyEmail.failed}
            place="agente"
          />
          <Button
            variant="secondary"
            label={extras.linkedin.label}
            href={extras.linkedin.href}
            target="_blank"
            rel="noreferrer"
            {...trackClick('linkedin', 'agente')}
          />
        </Reveal>
      )
  }
}
