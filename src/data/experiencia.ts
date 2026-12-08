// Copy of the Figma "Experiência" (95:841 desktop, 127:2066 mobile).

export type TimelineEntry = {
  period: string
  title: string
  body: string
}

export type ChipGroup = {
  label: string
  chips: string[]
}

export const experiencia = {
  eyebrow: 'Experiência',
  title: 'Experiência',
  lead: 'Engenheiro de software back-end desde 2022, com Node.js, TypeScript e AWS. Construo APIs, microsserviços, agentes de IA e integrações com CRMs e ERPs.',
  linkedinLabel: 'LinkedIn',
  githubLabel: 'GitHub',
  chipGroups: [
    {
      label: 'Stack principal',
      chips: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'APIs REST', 'Clean Architecture'],
    },
    {
      label: 'Também uso',
      chips: ['React', 'Next.js', 'LLMs: OpenAI e Claude', 'Tool calling', 'Agentes de voz (LiveKit)', 'n8n'],
    },
  ] satisfies ChipGroup[],
  timeline: [
    {
      period: '2025 – 2026',
      title: 'Engenheiro de software · Escale',
      body: 'Agente de voz com IA (LiveKit, OpenAI) integrado aos sistemas da Toyota e da Escale, em AWS Lambda e SQS: conversão de leads de 1,5% para 2,5%. Migrei o softphone Electron para Vite, com build 60% mais rápido.',
    },
    {
      period: '2023 – 2024',
      title: 'Desenvolvedor e analista de pré-venda · Fortics',
      body: 'Análise de viabilidade e orçamento de projetos, onboarding de novos desenvolvedores e webinars com cases de clientes.',
    },
    {
      period: '2022 – 2023',
      title: 'Desenvolvedor de software · Fortics',
      body: 'Chatbots no sz-chat integrados a CRMs e ERPs, e APIs REST em Node.js conectando o sz-chat ao n8n e ao Make.',
    },
    {
      period: '2025 – 2027',
      title: 'Análise e Desenvolvimento de Sistemas · FAM',
      body: 'Faculdade das Américas, em andamento. Na Alura: Engenharia de Software (ago 2026) e AI-Native Software Engineering (set 2026).',
    },
  ] satisfies TimelineEntry[],
} as const
