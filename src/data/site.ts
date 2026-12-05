// Shared facts used by more than one section. Section-specific copy lives in its own file in this folder.
export const site = {
  name: 'Gustavo Sabino',
  photoUrl: 'https://avatars.githubusercontent.com/u/57204754?v=4',
  email: 'gustavosabinodev@outlook.com',
  linkedinUrl: 'https://www.linkedin.com/in/gustavosabino/',
  githubUrl: 'https://github.com/sabinorush',
} as const

// Anchor ids of the sections the header and the hero link to.
export const sectionIds = {
  solucoes: 'solucoes',
  experiencia: 'experiencia',
  contato: 'contato',
} as const

export const navLinks = [
  { label: 'Soluções', href: `#${sectionIds.solucoes}` },
  { label: 'Experiência', href: `#${sectionIds.experiencia}` },
  { label: 'Contato', href: `#${sectionIds.contato}` },
] as const
