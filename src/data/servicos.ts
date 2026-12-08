// Copy of the Figma "O que eu faço" (95:800 desktop, 127:1881 mobile).

export type ServiceGroup = {
  // Anchor id the hero chat shortcuts ("Sites ↓") scroll to.
  id: string
  title: string
  description: string
  services: string[]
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
      services: ['Redesign de sites', 'Landing pages', 'E-commerce'],
    },
    {
      id: 'servicos-ia',
      title: 'IA',
      description:
        'Agentes que respondem com os dados da sua empresa e passam para uma pessoa quando precisa. Automações que tiram da equipe o trabalho repetido.',
      services: ['Agentes de IA', 'Automações com IA'],
    },
    {
      id: 'servicos-sob-medida',
      title: 'Sob medida',
      description: 'Quando nenhuma ferramenta pronta resolve: sistemas e integrações feitos para o processo da sua empresa.',
      services: ['Sistemas internos', 'Integrações entre ferramentas'],
    },
  ] satisfies ServiceGroup[],
  quickContact: {
    text: 'Tem um projeto em mente? Conte em poucas linhas.',
    buttonLabel: 'Falar sobre um projeto',
  },
} as const
