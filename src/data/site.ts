// Shared facts used by more than one section. Section-specific copy lives in its own file in this folder.
export const site = {
  name: 'Gustavo Sabino',
  role: 'Engenheiro de software · IA',
  photoUrl: 'https://avatars.githubusercontent.com/u/57204754?v=4',
  email: 'gustavosabinodev@outlook.com',
  linkedinUrl: 'https://www.linkedin.com/in/gustavosabino/',
  githubUrl: 'https://github.com/sabinorush',
  formspreeEndpoint: 'https://formspree.io/f/xyejzvry',
} as const

// Anchor ids of the sections the header, the hero chat and the buttons link to.
export const sectionIds = {
  servicos: 'o-que-eu-faco',
  projetos: 'projetos',
  experiencia: 'experiencia',
  contato: 'contato',
} as const

export const navLinks = [
  { label: 'Projetos', href: `#${sectionIds.projetos}` },
  { label: 'Experiência', href: `#${sectionIds.experiencia}` },
  { label: 'Contato', href: `#${sectionIds.contato}` },
] as const
