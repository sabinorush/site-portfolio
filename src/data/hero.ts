import type { ProjectSlug } from '@/lib/page-events'
import { sectionIds, site } from './site'

// Copy of the v2 hero (Figma 94:753 desktop, 127:1840 mobile). The agent's answers are scripted: Figma frame
// "Agente · respostas com atalhos" (139:1975). Each answer ends with shortcuts to the part of the page it talks about.

export type Shortcut = { label: string; href: string }

// What comes under the answer bubble.
export type AnswerExtras =
  | { kind: 'shortcuts'; shortcuts: Shortcut[] }
  | { kind: 'tags'; tags: string[]; shortcut: Shortcut }
  | {
      kind: 'project'
      project: ProjectSlug
      eyebrow: string
      title: string
      cta: string
      more: Shortcut
    }
  | {
      kind: 'contact'
      message: Shortcut
      copyEmail: { label: string; copied: string; announcement: string; failed: string }
      linkedin: Shortcut
    }

export type AgentExchange = {
  id: string
  question: string
  answer: string
  /** Where the agent "looked", shown under the answer. */
  tool: string
  extras: AnswerExtras
}

// Plays by itself after the welcome message; it has no chip.
export const openingExchange: AgentExchange = {
  id: 'exemplo',
  question: 'Me mostra um exemplo',
  answer: 'Tenho um de cada tipo. Este é o mais completo:',
  tool: '↳ consultou Projetos',
  extras: {
    kind: 'project',
    project: 'loja',
    eyebrow: 'Sob medida · E-commerce',
    title: 'Loja virtual com back-end próprio',
    cta: 'Ver em Projetos ↓',
    more: { label: 'Ver os outros 5 projetos ↓', href: '#projetos-grade' },
  },
}

// The suggested questions, in the order of the chips.
export const suggestedExchanges: AgentExchange[] = [
  {
    id: 'servicos',
    question: 'O que você faz?',
    answer: 'Ele faz sites, agentes e automações com IA, e software sob medida. Escolha um grupo para ver os detalhes:',
    tool: '↳ consultou Serviços',
    extras: {
      kind: 'shortcuts',
      shortcuts: [
        { label: 'Sites ↓', href: '#servicos-sites' },
        { label: 'IA ↓', href: '#servicos-ia' },
        { label: 'Sob medida ↓', href: '#servicos-sob-medida' },
      ],
    },
  },
  {
    id: 'experiencia',
    question: 'Você tem experiência com quê?',
    answer:
      'Engenheiro de software desde 2022, com Node.js, TypeScript e AWS. Hoje constrói e mantém sistemas sob medida, tanto novos quanto legados, além de agentes e integrações com IA.',
    tool: '↳ consultou Experiência',
    extras: {
      kind: 'tags',
      tags: ['Node.js', 'TypeScript', 'AWS'],
      shortcut: { label: 'Ver Experiência ↓', href: `#${sectionIds.experiencia}` },
    },
  },
  {
    id: 'contato',
    question: 'Como faço pra saber mais?',
    answer: 'Ele lê e responde pessoalmente. Escolha o jeito mais fácil pra você:',
    tool: '↳ consultou Contato',
    extras: {
      kind: 'contact',
      message: { label: 'Mandar mensagem ↓', href: `#${sectionIds.contato}` },
      copyEmail: {
        label: 'Copiar e-mail',
        copied: 'E-mail copiado',
        announcement: `E-mail ${site.email} copiado.`,
        failed: `Não deu para copiar. O e-mail é ${site.email}.`,
      },
      linkedin: { label: 'LinkedIn ↗', href: site.linkedinUrl },
    },
  },
]

export const hero = {
  title: { line1: 'Pergunte ao', line2: 'meu agente', dot: '.' },
  role: site.role,
  lead: {
    before: 'Ele foi feito do mesmo jeito que os agentes que eu entrego para empresas: ',
    highlight: 'responde com dados reais e chama uma pessoa quando precisa',
    after: '. Aqui, os dados são o meu trabalho.',
  },
  primaryAction: { label: 'Falar com o Gustavo', href: `#${sectionIds.contato}` },
  secondaryAction: { label: 'Ver o que eu faço', href: `#${sectionIds.servicos}` },
  chat: {
    title: 'Agente do Gustavo',
    status: 'responde na hora',
    welcome:
      'Oi! Sou o agente do Gustavo. Pergunte sobre o trabalho dele: o que ele faz, com o que tem experiência ou um exemplo de projeto.',
    messagesLabel: 'Conversa com o agente',
    questionsLabel: 'Perguntas sugeridas',
    typingLabel: 'O agente está digitando',
    inputPlaceholder: 'Escolha uma pergunta acima',
    send: 'Enviar',
    note: 'Respostas escritas por mim. Em breve, um agente de verdade.',
  },
  proof: [
    { value: '2022', label: 'back-end desde' },
    { value: 'Node.js · TypeScript · AWS', label: 'stack principal' },
    { value: 'Escale · Fortics', label: 'onde trabalhei' },
  ],
} as const
