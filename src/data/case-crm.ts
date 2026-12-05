// Copy of the "Integração com CRM" case (Figma 8:183 desktop, 11:99 mobile; funnel frames 14:4).
import type { FlowNodeProps } from '@/components/FlowNode'

export type CrmColumnId = 'novo' | 'qualificado' | 'proposta'
export type CrmCardId = 'marina' | 'carlos' | 'roberto' | 'fernanda'

export type CrmFunnelFrame = {
  /** Cards of each column, top to bottom. */
  columns: Record<CrmColumnId, CrmCardId[]>
  /** How many log entries have happened by this frame. */
  logCount: number
}

export const caseCrm = {
  title: 'Lead entra no CRM sozinho, já qualificado',
  challengeLabel: 'Problema',
  challenge:
    'Os leads chegavam pelo WhatsApp e pelo site, mas só iam para o CRM quando alguém lembrava de cadastrar. Muitos esfriavam antes do primeiro contato.',

  flow: [
    { title: 'Lead chega', detail: 'WhatsApp · formulário do site' },
    { title: 'Criado no CRM', detail: 'webhook → API do CRM' },
    { title: 'Agente qualifica', detail: 'conta de luz, cidade, tipo de imóvel', type: 'ai', badge: 'IA' },
    { title: 'Vendedor avisado', detail: 'card movido + resumo no WhatsApp' },
    { title: 'Follow-up', detail: 'automático em 2 dias' },
  ] satisfies FlowNodeProps[],

  funnel: {
    title: 'Funil no CRM',
    controls: { pause: 'Pausar', resume: 'Continuar', replay: 'Repetir' },
    columns: [
      { id: 'novo', label: 'Novo lead' },
      { id: 'qualificado', label: 'Qualificado' },
      { id: 'proposta', label: 'Proposta' },
    ] satisfies { id: CrmColumnId; label: string }[],
    cards: {
      marina: { name: 'Marina', detail: 'Conta de R$ 480/mês · Campinas' },
      carlos: { name: 'Carlos', detail: 'Site · aguardando' },
      roberto: { name: 'Roberto', detail: 'Comercial · Jundiaí' },
      fernanda: { name: 'Fernanda', detail: 'Enviada ontem' },
    } satisfies Record<CrmCardId, { name: string; detail: string }>,
    /** The card that moves through the funnel and is highlighted. */
    activeCard: 'marina' satisfies CrmCardId,
    log: [
      { time: '10:02', text: 'Marina chegou pelo WhatsApp' },
      { time: '10:02', text: 'Lead criado no CRM pelo webhook' },
      { time: '10:05', text: 'Agente qualificou: residencial, conta de R$ 480' },
      { time: '10:05', text: 'Vendedor Rafael avisado com o histórico da conversa' },
      { time: '10:20', text: 'Proposta enviada; follow-up agendado para daqui a 2 dias' },
    ],
    // Figma 14:4: Marina enters "Novo lead", moves up to "Qualificado" and ends in "Proposta".
    frames: [
      { columns: { novo: ['marina', 'carlos'], qualificado: ['roberto'], proposta: ['fernanda'] }, logCount: 2 },
      { columns: { novo: ['carlos'], qualificado: ['marina', 'roberto'], proposta: ['fernanda'] }, logCount: 4 },
      { columns: { novo: ['carlos'], qualificado: ['roberto'], proposta: ['marina', 'fernanda'] }, logCount: 5 },
    ] satisfies CrmFunnelFrame[],
  },

  decisions: {
    title: 'Decisões técnicas',
    items: [
      { point: 'Webhooks idempotentes.', reason: 'O mesmo lead nunca entra duas vezes.' },
      { point: 'Fila com nova tentativa para a API do CRM.', reason: 'Instabilidade do CRM não perde lead.' },
      { point: 'Uma camada por CRM.', reason: 'Trocar RD Station por HubSpot, Pipedrive ou Kommo não mexe no resto.' },
    ],
    stack: 'NestJS · Webhooks · Fila de jobs · RD Station · HubSpot · Pipedrive · Kommo · PostgreSQL',
  },
}
