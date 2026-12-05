// Copy of the "Case · Agente de IA" section (Figma 8:26 desktop, 11:38 mobile, animation frames 30:97).
import type { FlowNodeProps } from '@/components/FlowNode'
import type { TraceRowTone } from '@/components/TraceRow'

export type TraceStep = {
  time: string
  call: string
  args: string
  note: string
  tone?: TraceRowTone
}

/** One exchange of the demo: the customer writes, the agent runs some trace steps, then replies. */
export type DemoTurn = {
  customer: string
  reply: string
  /** How many trace steps exist once this turn has been handled (cumulative). */
  traceUntil: number
}

export type DecisionPoint = { point: string; reason: string }

export const caseAgente = {
  title: 'Atendente no WhatsApp que agenda sozinho',
  challengeLabel: 'Problema',
  challenge:
    'A recepção passava o dia respondendo as mesmas perguntas, e as mensagens da noite ficavam sem resposta até o dia seguinte.',

  flow: [
    { title: 'Mensagem no WhatsApp', detail: 'WhatsApp Cloud API' },
    { title: 'Agente decide o próximo passo', detail: 'LLM com instruções da clínica', type: 'ai', badge: 'IA' },
    { title: 'Consulta base e agenda', detail: 'tratamentos · Google Agenda' },
    { title: 'Responde e agenda', detail: 'evento + lembrete na véspera' },
    { title: 'Recepção assume', detail: 'urgência ou pedido do cliente', type: 'human' },
  ] satisfies FlowNodeProps[],

  demo: {
    // Screen reader only: name of the demo box and who says each message.
    label: 'Exemplo: conversa no WhatsApp da clínica e execução do agente',
    customerLabel: 'Cliente',
    agentLabel: 'Agente da clínica',
    clinic: 'Clínica Sorriso',
    channel: 'WhatsApp',
    clock: '21:47',
    typing: 'digitando…',
    traceTitle: 'execução do agente',
    traceSummary: '7 passos · 2,1 s',
    traceProgress: (done: number, total: number) => `${done} de ${total} passos`,
    replay: 'Ver de novo',
    turns: [
      {
        customer: 'Boa noite! Vocês fazem clareamento?',
        reply:
          'Boa noite! Fazemos sim. Começa com uma avaliação gratuita de 30 min com a Dra. Paula, para ver se o clareamento é indicado para você.',
        traceUntil: 2,
      },
      {
        customer: 'Quanto custa?',
        reply: 'O valor depende do caso e é passado na avaliação, que não tem custo. Quer agendar? Sábado tenho 9h ou 10h30.',
        traceUntil: 4,
      },
      {
        customer: '9h',
        reply: 'Pronto, Ana! Avaliação sábado às 9h com a Dra. Paula. Na sexta te mando a confirmação por aqui.',
        traceUntil: 5,
      },
      {
        customer: 'Ah, e um dente está doendo desde ontem.',
        reply: 'Dor precisa de atenção antes. Já passei sua conversa para a recepção, que abre às 8h e te chama logo cedo.',
        traceUntil: 7,
      },
    ] satisfies DemoTurn[],
    trace: [
      {
        time: '21:47:02',
        call: 'mensagem_recebida',
        args: '(whatsapp)',
        note: 'Cliente novo, fora do horário da recepção',
      },
      {
        time: '21:47:03',
        call: 'buscar_tratamento',
        args: '("clareamento") → avaliação, 30 min',
        note: 'Resposta vem da base da clínica, não da memória do modelo',
      },
      {
        time: '21:47:31',
        call: 'buscar_preco',
        args: '("clareamento") → sem valor fixo',
        note: 'Sem preço cadastrado, o agente não inventa um',
      },
      {
        time: '21:47:32',
        call: 'consultar_agenda',
        args: '(sáb, manhã) → 9h, 10h30',
        note: 'Horários reais do Google Agenda',
      },
      {
        time: '21:48:40',
        call: 'criar_agendamento',
        args: '(sáb 9h, Dra. Paula) → ok',
        note: 'Evento criado e lembrete agendado para sexta',
      },
      {
        time: '21:49:15',
        call: 'detectar_urgencia',
        args: '("dente doendo") → sim',
        note: 'Dor ou urgência não ficam com o agente',
      },
      {
        time: '21:49:16',
        call: 'passar_para_humano',
        args: '(recepção)',
        note: 'A conversa inteira vai junto, marcada como prioridade',
        tone: 'handoff',
      },
    ] satisfies TraceStep[],
  },

  benefits: {
    title: 'O que muda para a clínica',
    items: [
      { point: 'Dúvidas respondidas a qualquer hora.', reason: 'Com as informações que a clínica cadastrou, nada inventado.' },
      { point: 'Avaliação marcada direto na agenda.', reason: 'Sem conflito de horário.' },
      { point: 'Confirmação automática na véspera.', reason: 'Menos faltas.' },
      { point: 'Urgências chegam na recepção.', reason: 'Com a conversa inteira.' },
    ] satisfies DecisionPoint[],
  },

  decisions: {
    title: 'Decisões técnicas',
    items: [
      { point: 'O agente só oferece horário vindo da ferramenta de agenda.', reason: 'Evita prometer o que não existe.' },
      { point: 'Respostas presas à base da clínica.', reason: 'Se não sabe, diz que vai confirmar.' },
      { point: 'Lembretes em fila com nova tentativa.', reason: 'Uma falha da API não perde o aviso.' },
    ] satisfies DecisionPoint[],
    stack: 'Node.js · NestJS · WhatsApp Cloud API · LLM com tool calling · Google Agenda API · PostgreSQL',
  },
}
