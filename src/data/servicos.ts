import type { ProjectSlug } from '@/lib/page-events'

// Copy of the Figma "O que eu faço" (95:800 desktop, 127:1881 mobile).

// A service and the project in Projetos that shows it.
export type Service = { label: string; project: ProjectSlug }

export type ServiceGroup = {
  // Anchor id the hero chat shortcuts ("Sites ↓") scroll to.
  id: string
  title: string
  description: string
  services: Service[]
}

export const servicos = {
  eyebrow: 'O que eu faço',
  title: 'Do site ao agente de IA.',
  lead: 'Trabalho com empresas pequenas e médias. Você fala direto comigo do começo ao fim, e cada decisão vem explicada em português simples.',
  groups: [
    {
      id: 'servicos-sites',
      title: 'Sites',
      description: 'Sites rápidos e fáceis de atualizar, feitos para quem visita entender o que você oferece e chamar você.',
      services: [
        { label: 'Redesign de sites', project: 'redesign' },
        { label: 'Landing pages', project: 'landing' },
        { label: 'E-commerce', project: 'loja' },
      ],
    },
    {
      id: 'servicos-ia',
      title: 'IA',
      description:
        'Agentes que respondem com os dados da sua empresa e passam para uma pessoa quando precisa. Automações que tiram da equipe o trabalho repetido.',
      services: [
        { label: 'Agentes de IA', project: 'whatsapp' },
        { label: 'Automações com IA', project: 'automacao' },
      ],
    },
    {
      id: 'servicos-sob-medida',
      title: 'Sob medida',
      description: 'Quando nenhuma ferramenta pronta resolve: sistemas e integrações feitos para o processo da sua empresa.',
      services: [
        { label: 'Sistemas internos', project: 'loja' },
        { label: 'Integrações entre ferramentas', project: 'crm' },
      ],
    },
  ] satisfies ServiceGroup[],
  exampleLink: 'Ver exemplo',
  quickContact: {
    text: 'Tem um projeto em mente? Conte em poucas linhas.',
    buttonLabel: 'Falar sobre um projeto',
  },
} as const
