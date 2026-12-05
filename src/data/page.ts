import type { RichText } from './hero'
import { site } from './site'

// Copy of the Figma "Solutions Intro" (7:57 desktop, 11:35 mobile) and "Footer" (10:432 desktop, 11:324 mobile).

export const solutionsIntro = {
  title: 'Projetos que já tive experiência',
  description: 'Cada um com o problema que resolve, como os dados andam, uma demonstração e as decisões técnicas.',
} as const

export const footer = {
  signature: 'Gustavo Sabino · Sabino Software',
  links: [
    { label: 'LinkedIn', href: site.linkedinUrl },
    ' · ',
    { label: 'GitHub', href: site.githubUrl },
  ] satisfies RichText,
} as const
