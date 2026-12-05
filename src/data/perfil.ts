// Copy of the profile sections (Ciclo, Experiência, Contato), as approved in Figma.

export const ciclo = {
  title: 'Onde eu atuo no ciclo de um sistema',
  lead: 'Do problema ao sistema em produção. Você pode contratar o ciclo inteiro ou só uma etapa: uma consultoria de arquitetura, a implementação de algo já desenhado ou a manutenção de um sistema que já existe.',
  deliverableLabel: 'Entrega:',
  phases: [
    {
      title: 'Entender o problema',
      body: 'Conversas com quem usa, regras do negócio e o que conta como pronto.',
      deliverable: 'Escopo escrito, com critérios de aceite',
    },
    {
      title: 'Consultoria e arquitetura',
      body: 'Escolha de stack, desenho da solução, custos de infraestrutura e riscos.',
      deliverable: 'Documento de arquitetura com as alternativas comparadas',
    },
    {
      title: 'Design da experiência',
      body: 'Telas, fluxos e estados de cada tela antes do código.',
      deliverable: 'Protótipo no Figma, desktop e celular',
    },
    {
      title: 'Implementação',
      body: 'Código com testes automatizados e entregas que você vê funcionando.',
      deliverable: 'Sistema versionado no seu repositório',
    },
    {
      title: 'Implantação',
      body: 'Ambiente de produção, deploy automático, domínio e HTTPS.',
      deliverable: 'Sistema no ar, com o passo a passo documentado',
    },
    {
      title: 'Observabilidade e manutenção',
      body: 'Logs, métricas e rastreamento com OpenTelemetry, alertas no canal da equipe antes do cliente reclamar, correções e novas versões.',
      deliverable: 'Painel de saúde do sistema e evolução contínua',
    },
  ],
  loopNote: 'Depois da manutenção, cada nova versão começa de novo pelo entendimento do problema.',
}

export type TimelineEntry = {
  period: string
  title: string
  body: string
}

export const experiencia = {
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
  ],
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
  ],
}

export const contato = {
  title: 'Meus contatos',
  lead: 'Me chame no LinkedIn ou por e-mail. Respondo pessoalmente.',
  linkedinLabel: 'Me chamar no LinkedIn',
  copyEmailLabel: 'Copiar e-mail',
  copiedLabel: 'Copiado',
  copiedAnnouncement: 'E-mail copiado para a área de transferência.',
  copyFailedAnnouncement: 'Não foi possível copiar. O e-mail está escrito logo abaixo dos botões.',
  badge: {
    headline: 'Engenheiro de software back-end',
    actionLabel: 'Ver perfil',
    details: [
      // Current company after Escale (Mar 2026) is still unknown: kept as pending, shown in the warning color.
      { label: 'Empresa', value: 'Escale', pending: true },
      { label: 'Formação', value: 'Faculdade das Américas (FAM)' },
    ],
  },
}
