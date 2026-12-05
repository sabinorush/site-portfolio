// Gallery of the W1 "conversa" components, with the sample texts from the Figma "Componentes" and "Estados" pages.
import type { ReactNode } from 'react'
import { ChatBubble } from '@/components/ChatBubble'
import { KanbanCard } from '@/components/KanbanCard'
import { LogRow } from '@/components/LogRow'
import { TelegramAlert } from '@/components/TelegramAlert'
import { TraceRow } from '@/components/TraceRow'

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-h3 text-text-primary">{title}</h2>
      {children}
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-mono-s text-text-secondary">{children}</p>
}

const alert = 'Alerta: erro no checkout em 4,2% nos últimos 5 min (limite 2%).'

export function ConversaGallery() {
  return (
    <div className="flex flex-col gap-12">
      <h1 className="text-display-h2-mobile lg:text-display-h2">Conversa</h1>

      <Group title="ChatBubble">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-2">
            <Label>outgoing (Visitor)</Label>
            <ChatBubble tone="outgoing" message="O que você faz?" className="w-[220px]" />
          </div>
          <div className="flex flex-col gap-2">
            <Label>incoming (Agent)</Label>
            <ChatBubble tone="incoming" message="O que você faz?" tool="buscar_servicos()" className="w-[360px]" />
          </div>
          <div className="flex flex-col gap-2">
            <Label>handoff (Agent Handoff)</Label>
            <ChatBubble tone="handoff" message="O que você faz?" tool="buscar_servicos()" className="w-[360px]" />
          </div>
        </div>
        <Label>WhatsApp da clínica: cliente = incoming, agente = outgoing, typing</Label>
        <div className="flex w-full max-w-[470px] flex-col gap-2.5 rounded-xl border border-border-default bg-bg-inset p-4">
          <ChatBubble tone="incoming" message="Boa noite! Vocês fazem clareamento?" className="w-[320px]" />
          <ChatBubble
            tone="outgoing"
            message="Boa noite! Fazemos sim. Começa com uma avaliação gratuita de 30 min com a Dra. Paula, para ver se o clareamento é indicado para você."
            className="w-[330px]"
          />
          <ChatBubble tone="incoming" message="Quanto custa?" className="w-[320px]" />
          <ChatBubble tone="outgoing" message="digitando…" typing className="w-[330px]" />
        </div>
      </Group>

      <Group title="TraceRow">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex w-full max-w-[600px] flex-col gap-2">
            <Label>tool</Label>
            <TraceRow
              time="21:47:03"
              call="consultar_agenda"
              args="(sáb, manhã) → 9h, 10h30"
              note="Horários reais do Google Agenda"
            />
          </div>
          <div className="flex w-full max-w-[600px] flex-col gap-2">
            <Label>handoff</Label>
            <TraceRow
              tone="handoff"
              time="21:47:03"
              call="passar_para_humano"
              args="(se urgência)"
              note="Horários reais do Google Agenda"
            />
          </div>
        </div>
        <Label>dimmed (anteriores) e lit (mais recentes)</Label>
        <div className="flex w-full max-w-[710px] flex-col rounded-xl border border-border-default bg-bg-page">
          <TraceRow
            dimmed
            time="21:47:02"
            call="mensagem_recebida"
            args="(whatsapp)"
            note="Cliente novo, fora do horário da recepção"
          />
          <TraceRow
            dimmed
            time="21:48:40"
            call="criar_agendamento"
            args="(sáb 9h, Dra. Paula) → ok"
            note="Evento criado e lembrete agendado para sexta"
          />
          <TraceRow
            time="21:49:15"
            call="detectar_urgencia"
            args={'("dente doendo") → sim'}
            note="Dor ou urgência não ficam com o agente"
          />
          <TraceRow
            tone="handoff"
            time="21:49:16"
            call="passar_para_humano"
            args="(recepção)"
            note="A conversa inteira vai junto, marcada como prioridade"
          />
        </div>
      </Group>

      <Group title="LogRow">
        <div className="flex w-full max-w-[420px] flex-col gap-2">
          <LogRow time="10:02" text="Marina chegou pelo WhatsApp" />
          <LogRow time="10:03" text="Texto longo para conferir a quebra de linha ao lado da coluna fixa de horário no celular" />
        </div>
      </Group>

      <Group title="TelegramAlert">
        <div className="flex flex-col gap-6 lg:flex-row">
          <TelegramAlert tone="danger" bot="Monitor da loja" message={alert} time="21:14" className="lg:w-[440px]" />
          <TelegramAlert tone="warning" bot="Monitor da loja" message={alert} time="21:14" className="lg:w-[440px]" />
          <TelegramAlert tone="resolved" bot="Monitor da loja" message={alert} time="21:14" className="lg:w-[440px]" />
        </div>
      </Group>

      <Group title="KanbanCard">
        <div className="flex gap-6">
          <KanbanCard name="Marina" detail="Conta de R$ 480/mês · Campinas" className="w-[190px]" />
          <KanbanCard name="Marina" detail="Conta de R$ 480/mês · Campinas" active className="w-[190px]" />
        </div>
      </Group>
    </div>
  )
}
