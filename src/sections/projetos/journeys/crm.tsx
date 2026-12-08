import { Phone, Spacer, StatusBar, Tap } from '../Phone'
import { Bubble, ChatHeader, ChatInput, Field, ScreenButton } from './parts'
import enviar from '@/assets/projetos/crm/enviar.svg'

// Figma "Case Screen/CRM/*" (the site form, the agent chat, the sales funnel) and its taps from 120:3464.

function Formulario() {
  return (
    <Phone className="bg-(--phone-card)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3] whitespace-nowrap text-(--phone-navy)">
        <p className="text-[15px] font-semibold tracking-[-0.3px]">Atlas</p>
        <p className="text-[11px] font-medium">Contato</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-3.5 pt-0.5">
        <p className="text-[17px]/[1.3] font-semibold tracking-[-0.17px] whitespace-nowrap text-(--phone-ink)">Fale com a gente</p>
        <Field label="Nome" line="border-(--sheet-line)">
          <p className="whitespace-nowrap">Lucas Prado</p>
        </Field>
        <Field label="Empresa" line="border-(--sheet-line)">
          <p className="whitespace-nowrap">Prado Engenharia</p>
        </Field>
        <Field label="Mensagem" line="border-(--sheet-line)" className="items-start pb-[22px]">
          <p className="min-w-0 flex-1">Precisamos climatizar um escritório de 400 m².</p>
        </Field>
      </div>
      <Spacer />
      <ScreenButton label="Enviar" className="bg-(--phone-navy)" />
      <Tap at={0.1429} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

const sent = 'bg-(--crm-sent) whitespace-nowrap'

function Agente() {
  return (
    <Phone className="bg-(--crm-wallpaper)">
      <StatusBar className="bg-(--phone-card)" />
      <ChatHeader initials="At" avatar="bg-(--phone-navy)" name="Atlas · assistente" status="responde na hora" />
      <div className="flex w-full shrink-0 flex-col gap-1.5 px-2.5 pt-2.5">
        <Bubble className="w-[166px]">Obrigado, Lucas! Para quando vocês precisam?</Bubble>
        <div className="flex w-full justify-end">
          <Bubble className={sent}>Até o fim do mês.</Bubble>
        </div>
        <Bubble className="w-[166px]">Já existe a planta do espaço?</Bubble>
        <div className="flex w-full justify-end">
          <Bubble className={sent}>Sim, está pronta.</Bubble>
        </div>
        <Bubble className="w-[166px] items-start border border-(--phone-positive)">
          <p className="text-[10.5px] font-semibold whitespace-nowrap text-(--phone-positive)">Resumo para o vendedor</p>
          <p>400 m² · este mês · planta pronta</p>
          <p className="rounded-[6px] bg-(--phone-positive-subtle) px-1.5 py-0.5 font-mono text-[9.5px] whitespace-nowrap text-(--phone-positive)">
            lead quente
          </p>
        </Bubble>
      </div>
      <Spacer />
      <ChatInput send={enviar} />
    </Phone>
  )
}

function Stage({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex w-full items-center justify-between text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">
      <p className="font-medium">{label}</p>
      <p>{count}</p>
    </div>
  )
}

function Funil() {
  return (
    <Phone className="bg-(--crm-wallpaper)">
      <StatusBar />
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-2.5 pt-1">
        <div className="flex w-full flex-col gap-0.5 rounded-[12px] bg-(--phone-card) px-3 py-2.5 leading-[1.3] shadow-phone-notification">
          <div className="flex w-full items-center justify-between text-[10px] whitespace-nowrap text-(--phone-muted)">
            <p className="font-medium">CRM</p>
            <p>agora</p>
          </div>
          <p className="text-[11.5px] font-medium text-(--phone-ink)">Novo lead quente: Lucas Prado</p>
        </div>
        <p className="text-[13px]/[1.3] font-semibold whitespace-nowrap text-(--phone-ink)">Funil de vendas</p>
        <Stage label="Qualificado" count={1} />
        <div className="flex w-full flex-col gap-[3px] rounded-[12px] border-[1.2px] border-(--phone-positive) bg-(--phone-card) px-3 py-2.5 leading-[1.3] whitespace-nowrap">
          <p className="text-[11.5px] font-medium text-(--phone-ink)">Lucas Prado · Prado Engenharia</p>
          <p className="font-mono text-[10px] text-(--phone-positive)">IA · quente</p>
          <p className="text-[10.5px] text-(--phone-muted)">400 m² · este mês</p>
        </div>
        <Stage label="Novo" count={2} />
        <p className="w-full rounded-[12px] bg-(--phone-card) px-3 py-2 text-[11px]/[1.3] whitespace-nowrap text-(--phone-ink)">Ana · site</p>
        <p className="w-full rounded-[12px] bg-(--phone-card) px-3 py-2 text-[11px]/[1.3] whitespace-nowrap text-(--phone-ink)">Marcos · site</p>
      </div>
      <Spacer />
      <ScreenButton label="Ligar para o Lucas" className="bg-(--phone-navy)" />
      <Tap at={0.7143} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

export { Formulario, Agente, Funil }
