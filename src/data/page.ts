import type { RichText } from './hero'
import { site } from './site'

// Copy of the Figma "Solutions Intro" (7:57 desktop, 11:35 mobile) and "Footer" (10:432 desktop, 11:324 mobile).

export const solutionsIntro = {
  title: 'Três soluções, explicadas por dentro',
  description:
    'Cada uma com o problema que resolve, como os dados andam, uma demonstração e as decisões técnicas. Se você é dono de empresa, o topo basta. Se é recrutador, o fim é para você.',
} as const

export const footer = {
  signature: 'Gustavo Sabino',
  links: [
    { label: 'LinkedIn', href: site.linkedinUrl },
    ' · ',
    { label: 'GitHub', href: site.githubUrl },
  ] satisfies RichText,
} as const
