// Copy of the "Site + CRM" case (Figma 44:3 desktop, 45:97 mobile; animation frames 46:190 on the Estados page).
import type { FlowNodeProps } from '@/components/FlowNode'
import type { LayerCellProps } from '@/components/LayerCell'

export type CrmColumnId = 'novo' | 'qualificado' | 'proposta'
export type CrmCardId = 'juliana' | 'pedro' | 'camila' | 'lucas'

export type JourneyFrame = {
  /** empty: placeholders only; typing: the fields fill in one character at a time; sent: the form was sent. */
  form: 'empty' | 'typing' | 'sent'
  /** Cards of each column, top to bottom. */
  columns: Record<CrmColumnId, CrmCardId[]>
  /** What the CRM knows about the lead at this point (detail line of the moving card). */
  activeDetail: string
  /** How many log entries have happened by this frame. */
  logCount: number
}

const before: JourneyFrame['columns'] = { novo: ['pedro'], qualificado: ['camila'], proposta: ['lucas'] }

export const caseCrm = {
  title: 'Lead do site entra no CRM sozinho, já qualificado',
  challengeLabel: 'Problema',
  challenge:
    'Uma escola de idiomas investe em anúncios no Google e no Instagram, mas o formulário do site cai num e-mail que ninguém olha no fim de semana. O lead só entra no CRM quando alguém lembra de cadastrar, e muitos esfriam antes do primeiro contato.',

  flow: [
    { title: 'Anúncio ou busca', detail: 'Google Ads · Instagram' },
    { title: 'Landing page', detail: 'formulário de 3 campos + origem' },
    { title: 'Criado no CRM', detail: 'webhook → fila → API do CRM' },
    { title: 'Agente qualifica', detail: 'nível, objetivo e horário no WhatsApp', type: 'ai', badge: 'IA' },
    { title: 'Vendedor avisado', detail: 'card movido + resumo no WhatsApp' },
  ] satisfies FlowNodeProps[],

  journey: {
    title: 'Jornada do lead',
    controls: { pause: 'Pausar', resume: 'Continuar', replay: 'Repetir' },
    page: {
      label: 'Landing page',
      url: 'escola.com.br/ingles-negocios',
      eyebrow: 'Aula experimental grátis',
      title: 'Inglês para negócios em 6 meses',
      fields: [
        { placeholder: 'Nome', value: 'Juliana Alves' },
        { placeholder: 'WhatsApp', value: '(11) 98765-4321' },
        // A select: it is picked at once instead of typed.
        { placeholder: 'Curso: Inglês para negócios', value: 'Curso: Inglês para negócios', picked: true },
      ],
      action: 'Quero minha aula',
      sent: 'Recebido ✓',
    },
    crm: { label: 'CRM', meta: 'funil de matrículas' },
    columns: [
      { id: 'novo', label: 'Novo lead' },
      { id: 'qualificado', label: 'Qualificado' },
      { id: 'proposta', label: 'Proposta' },
    ] satisfies { id: CrmColumnId; label: string }[],
    cards: {
      juliana: { name: 'Juliana', detail: '' },
      pedro: { name: 'Pedro', detail: 'Espanhol · aguardando' },
      camila: { name: 'Camila', detail: 'Inglês · intermediário · manhã' },
      lucas: { name: 'Lucas', detail: 'Proposta enviada ontem' },
    } satisfies Record<CrmCardId, { name: string; detail: string }>,
    /** The card the lead from the form becomes; it moves through the funnel and is highlighted. */
    activeCard: 'juliana' as const satisfies CrmCardId,
    log: [
      { time: '09:12', text: 'Juliana enviou o formulário da página de Inglês para negócios' },
      { time: '09:12', text: 'Lead criado no CRM com origem google / cpc e campanha ingles-negocios' },
      { time: '09:13', text: 'Agente qualificou no WhatsApp: nível intermediário, aulas à noite' },
      { time: '09:14', text: 'Vendedor Rafael avisado com o resumo da conversa' },
      { time: '09:20', text: 'Proposta enviada; follow-up agendado para daqui a 2 dias' },
    ],
    // Figma frames 0–5 on the Estados page; "typing" sits between frames 0 and 1.
    frames: [
      { form: 'empty', columns: before, activeDetail: '', logCount: 0 },
      { form: 'typing', columns: before, activeDetail: '', logCount: 0 },
      { form: 'sent', columns: before, activeDetail: '', logCount: 1 },
      {
        form: 'sent',
        columns: { novo: ['juliana', 'pedro'], qualificado: ['camila'], proposta: ['lucas'] },
        activeDetail: 'Inglês para negócios · google / cpc',
        logCount: 2,
      },
      {
        form: 'sent',
        columns: { novo: ['pedro'], qualificado: ['juliana', 'camila'], proposta: ['lucas'] },
        activeDetail: 'Intermediário · aulas à noite',
        logCount: 3,
      },
      {
        form: 'sent',
        columns: { novo: ['pedro'], qualificado: ['juliana', 'camila'], proposta: ['lucas'] },
        activeDetail: 'Intermediário · noite · Rafael',
        logCount: 4,
      },
      {
        form: 'sent',
        columns: { novo: ['pedro'], qualificado: ['camila'], proposta: ['juliana', 'lucas'] },
        activeDetail: 'Intermediário · noite · Rafael',
        logCount: 5,
      },
    ] satisfies JourneyFrame[],
  },

  problems: {
    title: 'Problema do negócio → solução',
    rows: [
      {
        problem: 'Não sabe qual anúncio traz matrícula',
        solution: '→ Origem, campanha e anúncio gravados em cada lead, do clique até a matrícula.',
      },
      { problem: 'Formulário cai num e-mail esquecido', solution: '→ Lead criado no CRM na hora, sem ninguém digitar nada.' },
      {
        problem: 'Lead esfria no fim de semana',
        solution: '→ O agente responde na hora, qualifica e avisa o vendedor com o resumo.',
      },
      { problem: 'Formulário longo afasta', solution: '→ Três campos; o resto o agente pergunta na conversa.' },
      { problem: 'Spam e lead repetido', solution: '→ Proteção contra robôs, e o mesmo telefone nunca vira dois leads.' },
    ],
  },

  decisions: {
    title: 'Decisões técnicas',
    items: [
      { point: 'Webhooks idempotentes.', reason: 'O mesmo telefone nunca vira dois leads.' },
      { point: 'Fila com nova tentativa para a API do CRM.', reason: 'Instabilidade do CRM não perde lead.' },
      { point: 'Uma camada por CRM.', reason: 'Trocar RD Station por HubSpot, Pipedrive ou Kommo não mexe no resto.' },
    ],
    stack:
      'Next.js · NestJS · Webhooks · Fila de jobs · WhatsApp API · RD Station · HubSpot · Pipedrive · Kommo · PostgreSQL',
  },

  layers: {
    title: 'Arquitetura em camadas',
    meta: '5 camadas',
    items: [
      {
        layer: 'Landing page',
        description: 'Uma página por curso ou campanha, rápida e medida, com o formulário no topo.',
        tools: 'Next.js · Vercel',
      },
      {
        layer: 'Captura e origem',
        description: 'Campanha e clique do anúncio guardados com o lead; consentimento da LGPD registrado.',
        tools: 'UTM · gclid · Zod',
      },
      {
        layer: 'Integração com o CRM',
        description: 'Webhook entra numa fila e vai para a API do CRM com nova tentativa; nunca entra duas vezes.',
        tools: 'NestJS · fila · RD Station',
      },
      {
        layer: 'Agente de qualificação',
        description: 'Conversa no WhatsApp, grava nível, objetivo e horário no card e move o lead no funil.',
        tools: 'LLM · WhatsApp API · CRM',
      },
      {
        layer: 'Medição',
        description: 'Matrícula enviada de volta ao Google e ao Meta, para os anúncios otimizarem pelo que vende.',
        tools: 'GA4 · API de conversões',
      },
    ] satisfies Omit<LayerCellProps, 'as' | 'className'>[],
  },
}
