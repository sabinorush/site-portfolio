import type { ClickEvent } from '@/lib/analytics'
import { sectionIds, site } from './site'

// Copy of the Figma hero (7:17 desktop, 11:6 mobile). The agent's answers are scripted, from the Estados frame "Agente: respostas" (14:131).

export type TextLink = { label: string; href: string; event?: ClickEvent }

// Plain text, or a link inside the text.
export type RichText = ReadonlyArray<string | TextLink>

export type AgentExchange = {
  id: string
  question: string
  answer: RichText
  /** Tool the agent "called", shown under the answer. */
  tool: string
}

const linkedin: TextLink = { label: 'LinkedIn', href: site.linkedinUrl, event: 'linkedin' }
const github: TextLink = { label: 'GitHub', href: site.githubUrl, event: 'github' }

// Shown when the hero comes into view, before any chip is clicked.
export const openingExchange: AgentExchange = {
  id: 'servicos',
  question: 'O que você faz?',
  answer: [
    'Construo agentes de IA para atendimento, integrações com CRM e sistemas sob medida. Quer ver um exemplo de cada?',
  ],
  tool: 'buscar_servicos()',
}

// The suggested questions, in the order of the chips.
export const suggestedExchanges: AgentExchange[] = [
  {
    id: 'experiencia',
    question: 'Você tem experiência com quê?',
    answer: [
      'Back-end desde 2022 com Node.js, NestJS, TypeScript e AWS. Fui engenheiro de software na Escale e, antes, desenvolvedor na Fortics. Cursando Análise e Desenvolvimento de Sistemas na FAM.',
    ],
    tool: "buscar_curriculo('stack')",
  },
  {
    id: 'exemplo',
    question: 'Me mostra um exemplo',
    answer: [
      'O mais pedido é o atendente no WhatsApp: responde dúvidas, consulta a agenda e marca o horário sozinho. Ele está logo abaixo, explicado por dentro.',
    ],
    tool: "buscar_solucao('agente whatsapp')",
  },
  {
    id: 'contato',
    question: 'Como faço pra saber mais?',
    answer: [
      'Fala direto com o Gustavo. Ele responde pessoalmente: ',
      { label: site.email, href: `mailto:${site.email}`, event: 'email' },
      ' · ',
      linkedin,
      ' · ',
      github,
    ],
    tool: 'buscar_contato()',
  },
]

export const hero = {
  title: 'Pergunte ao meu agente.',
  lead: {
    before: 'Ele foi feito do mesmo jeito que os agentes que eu entrego para empresas: ',
    highlight: 'responde com dados reais e chama uma pessoa quando precisa',
    after: '. Aqui, os dados são o meu trabalho.',
  },
  primaryAction: { label: 'Falar com o Gustavo', href: `#${sectionIds.contato}` },
  secondaryAction: { label: 'Ver currículo', href: `#${sectionIds.experiencia}` },
  chat: {
    title: 'Agente do Gustavo',
    subtitle: ' · demonstração',
    meta: 'ferramentas visíveis',
    messagesLabel: 'Conversa com o agente',
    questionsLabel: 'Perguntas sugeridas',
    typing: 'digitando…',
    note: 'Respostas prontas neste protótipo. No site, pode ser um agente de verdade.',
  },
  proof: {
    lead: 'Back-end desde 2022',
    rest: [' · Node.js, TypeScript e AWS · Escale e Fortics · ', github, ' · ', linkedin] as RichText,
  },
} as const
