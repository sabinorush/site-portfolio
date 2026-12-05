// Copy of the profile sections (Ciclo, Experiência, Contato). Career facts follow his LinkedIn CV (Dec 2026).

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
      chips: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'AWS', 'Serverless', 'Docker', 'Redis'],
    },
    {
      label: 'Também uso',
      chips: ['React', 'Next.js', 'n8n', 'OpenAI API', 'Tool calling', 'Agentes de voz (LiveKit)', 'OpenSearch'],
    },
  ],
  timeline: [
    {
      period: '2025 – 2026',
      title: 'Engenheiro de software · Escale',
      body: 'Plataforma de telefonia: discador em Node.js com AWS Lambda e SQS dentro das regras da Anatel, registro das chamadas (CDR) no OpenSearch e integrações de um agente de voz com IA (LiveKit, n8n, RAG) que converteu cerca de 10% de uma base de 500 leads.',
    },
    {
      period: '2022 – 2025',
      title: 'Desenvolvedor de software · Fortics',
      body: 'Chatbots do sz-chat integrados a APIs de terceiros em Node.js, automações com n8n e Make, IA com a API da OpenAI e relatórios no Looker Studio. Na pré-venda, orçamento de projetos e apresentação da plataforma a clientes.',
    },
    {
      period: '2025 – 2027',
      title: 'Análise e Desenvolvimento de Sistemas · FAM',
      body: 'Centro Universitário FAM, em andamento. Certificação AI-Native Software Engineering.',
    },
    {
      period: '2021',
      title: 'Bootcamp de desenvolvimento web · Generation Brasil',
      body: 'Curso intensivo de desenvolvimento web, de setembro a dezembro.',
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
      // No company line: the official LinkedIn badge shows whatever the profile says.
      { label: 'Formação', value: 'Centro Universitário FAM' },
    ],
  },
}
