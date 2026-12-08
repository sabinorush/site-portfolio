import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Phone, Spacer, StatusBar, Tap } from '../Phone'
import { Anim } from '../Anim'
import { POP, track } from '../timeline'
import { Bubble, ChatHeader, ChatInput } from './parts'
import enviar from '@/assets/projetos/whatsapp/enviar.svg'

/*
  Figma "Case Screen/WhatsApp/*" (the clinic's chat) and its keyframes from the journey frame 120:2282:
  each message drops in from 14px above, one after another, over a 9.2 s loop.
*/

type Align = 'start' | 'center' | 'end'

const rowAlign: Record<Align, string> = { start: 'justify-start', center: 'justify-center', end: 'justify-end' }

// A row of the conversation that enters at `at` (fraction of the loop).
function Message({ at, align, children }: { at: number; align: Align; children: ReactNode }) {
  return (
    <Anim
      className={cn('flex w-full', rowAlign[align])}
      opacity={track([0, at, at + 0.024, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])}
      y={track([0, at, at + 0.0305, 1], [-14, -14, 0, 0], ['linear', POP, 'linear'])}
    >
      {children}
    </Anim>
  )
}

function Notice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('rounded-[8px] bg-(--phone-card) px-2 py-[3px] text-[9.5px]/[1.3] font-medium whitespace-nowrap text-(--phone-muted)', className)}>
      {children}
    </p>
  )
}

const sent = 'bg-(--chat-sent)'

function Chat({ status, children }: { status: string; children: ReactNode }) {
  return (
    <Phone className="bg-(--chat-wallpaper)">
      <StatusBar className="bg-(--phone-card)" />
      <ChatHeader
        initials="CS"
        avatar="bg-(--phone-positive)"
        name="Clínica Sorriso"
        status={status}
        className="border-b border-(--phone-line)"
      />
      <div className="flex w-full shrink-0 flex-col gap-1.5 px-2.5 pt-2.5">{children}</div>
      <Spacer />
      <ChatInput send={enviar} />
    </Phone>
  )
}

function Duvida() {
  return (
    <Chat status="responde na hora">
      <Message at={0.0217} align="center">
        <Notice>hoje · 21:47</Notice>
      </Message>
      <Message at={0.0543} align="end">
        <Bubble className={cn('w-[162px]', sent)}>Boa noite! Vocês fazem clareamento?</Bubble>
      </Message>
      <Message at={0.1033} align="start">
        <Bubble className="w-[162px]">Boa noite! Fazemos sim. Começa com uma avaliação gratuita de 30 min com a Dra. Paula.</Bubble>
      </Message>
      <Message at={0.1522} align="end">
        <Bubble className={cn('whitespace-nowrap', sent)}>Quanto custa?</Bubble>
      </Message>
      <Message at={0.1957} align="start">
        <Bubble className="w-[162px]">O valor depende do caso e é passado na avaliação, que não tem custo.</Bubble>
      </Message>
    </Chat>
  )
}

function Agenda() {
  return (
    <Chat status="responde na hora">
      <Message at={0.3207} align="start">
        <Bubble className="w-[162px]">Quer agendar? Sábado tenho 9h ou 10h30.</Bubble>
      </Message>
      <Message at={0.3478} align="start">
        <div className="flex gap-1.5">
          {['Sáb 9h', 'Sáb 10h30'].map((slot) => (
            <p
              key={slot}
              className="rounded-[14px] border border-(--phone-positive) bg-(--phone-card) px-2.5 py-[5px] text-[11px]/[1.3] font-medium whitespace-nowrap text-(--phone-positive)"
            >
              {slot}
            </p>
          ))}
        </div>
      </Message>
      <Message at={0.4185} align="end">
        <Bubble className={cn('whitespace-nowrap', sent)}>Sáb 9h</Bubble>
      </Message>
      <Message at={0.4457} align="start">
        <Bubble className="w-[162px] border border-(--phone-positive)">
          <p className="text-[11.5px] font-semibold whitespace-nowrap text-(--phone-positive)">Avaliação marcada</p>
          <p>Sábado, 9h · Dra. Paula</p>
          <p className="text-[10px] whitespace-nowrap text-(--phone-muted)">Lembrete na sexta, por aqui.</p>
        </Bubble>
      </Message>
      <Message at={0.4783} align="start">
        <Bubble className="w-[162px]">Pronto, Ana! Na sexta te mando a confirmação.</Bubble>
      </Message>
      <Tap at={0.375} peakMs={120} endMs={450} className="top-[126px] left-[22.5px]" />
    </Chat>
  )
}

function Recepcao() {
  return (
    <Chat status="recepção">
      <Message at={0.6033} align="end">
        <Bubble className={cn('w-[162px]', sent)}>Ah, e um dente está doendo desde ontem.</Bubble>
      </Message>
      <Message at={0.6359} align="start">
        <Bubble className="w-[162px]">Dor precisa de atenção antes. Já passei sua conversa para a recepção, que abre às 8h.</Bubble>
      </Message>
      <Message at={0.6739} align="center">
        <Notice className="bg-(--chat-priority) text-(--chat-priority-text)">Conversa com a recepção · prioridade</Notice>
      </Message>
      <Message at={0.7011} align="center">
        <Notice>amanhã · 8:02</Notice>
      </Message>
      <Message at={0.7337} align="start">
        <Bubble className="w-[162px]">
          <p className="text-[9.5px] font-medium whitespace-nowrap text-(--phone-positive)">Júlia · recepção</p>
          <p>Bom dia, Ana! Consegue vir hoje às 8h30?</p>
        </Bubble>
      </Message>
    </Chat>
  )
}

export { Duvida, Agenda, Recepcao }
