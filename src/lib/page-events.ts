/*
  Sections talk to each other through two window events, so a button in one section can act on another
  without a shared store:
  - selectProject: the hero chat and the grid put a project in the Projetos highlight.
  - prefillContact: "Quero uma loja assim" and similar buttons pick the subject in the contact form.
  Each helper also scrolls to the target section.
*/
import { sectionIds } from '@/data/site'

export const projectSlugs = ['loja', 'landing', 'redesign', 'whatsapp', 'automacao', 'crm'] as const
export type ProjectSlug = (typeof projectSlugs)[number]

export const contactSubjects = ['site', 'loja', 'ia', 'sob-medida', 'outro'] as const
export type ContactSubject = (typeof contactSubjects)[number]

const SELECT_PROJECT = 'page:select-project'
const PREFILL_CONTACT = 'page:prefill-contact'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function selectProject(slug: ProjectSlug) {
  window.dispatchEvent(new CustomEvent<ProjectSlug>(SELECT_PROJECT, { detail: slug }))
  scrollToSection(sectionIds.projetos)
}

export function prefillContact(subject: ContactSubject) {
  window.dispatchEvent(new CustomEvent<ContactSubject>(PREFILL_CONTACT, { detail: subject }))
  scrollToSection(sectionIds.contato)
}

function listen<T>(name: string, handler: (value: T) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<T>).detail)
  window.addEventListener(name, listener)
  return () => window.removeEventListener(name, listener)
}

export const onSelectProject = (handler: (slug: ProjectSlug) => void) => listen(SELECT_PROJECT, handler)
export const onPrefillContact = (handler: (subject: ContactSubject) => void) => listen(PREFILL_CONTACT, handler)
