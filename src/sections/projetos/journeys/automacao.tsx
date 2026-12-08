import { cn } from '@/lib/utils'
import { Phone, Spacer, StatusBar } from '../Phone'
import { Bubble, ChatHeader, ChatInput } from './parts'
import enviar from '@/assets/projetos/automacao/enviar.svg'

// Figma "Case Screen/Automação/*" (an order, the spreadsheet it fills, the team's alert). No inner animation.

function Line({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex w-full items-center justify-between text-[11px]/[1.3] whitespace-nowrap">
      <p className="text-(--phone-muted)">{label}</p>
      <p className={cn('text-(--phone-ink)', strong && 'font-semibold')}>{value}</p>
    </div>
  )
}

function Pedido() {
  return (
    <Phone className="bg-(--phone-card)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3] text-(--phone-muted)">
        <p className="text-[12px] whitespace-pre">{'‹  Caixa de entrada'}</p>
        <p className="text-[10.5px] whitespace-nowrap">08:02</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-3 px-3.5 pt-1">
        <div className="flex items-center gap-2">
          <p className="flex size-7 shrink-0 items-center justify-center rounded-[14px] bg-(--inbox-avatar) text-[10px]/[1.3] font-semibold text-(--phone-card)">
            LE
          </p>
          <div className="flex flex-col leading-[1.3] whitespace-nowrap">
            <p className="text-[12px] font-medium text-(--phone-ink)">Loja Exemplo</p>
            <p className="text-[10px] text-(--phone-muted)">novo pedido pelo site</p>
          </div>
        </div>
        <p className="text-[17px]/[1.3] font-semibold tracking-[-0.17px] whitespace-nowrap text-(--phone-ink)">Pedido #1042</p>
        <div className="flex w-full flex-col gap-1.5 rounded-[12px] bg-(--sheet-card) px-3 py-2.5">
          <p className="text-[11.5px]/[1.3] whitespace-nowrap text-(--phone-ink)">2× Caneca esmaltada · SKU-88</p>
          <p className="text-[11.5px]/[1.3] whitespace-nowrap text-(--phone-ink)">1× Pano de prato · SKU-12</p>
          <div className="h-px w-full bg-(--sheet-line)" />
          <Line label="Cliente" value="Marina S." />
          <Line label="Entrega" value="retirada na loja" />
          <Line label="Total" value="R$ 156,00" strong />
        </div>
        <p className="text-[10.5px]/[1.3] text-(--phone-muted)">Antes, alguém copiava cada pedido destes à mão para a planilha.</p>
      </div>
      <Spacer />
    </Phone>
  )
}

const columns = ['w-10', 'w-[66px]', 'w-8', 'w-[66px]'] as const

type Row = { cells: readonly [string, string, string, string]; className?: string }

const rows: readonly Row[] = [
  { cells: ['#', 'Cliente', 'Itens', 'Total'], className: 'bg-(--sheet-head) text-(--phone-muted) font-medium' },
  { cells: ['1040', 'Rafael', '1', 'R$ 48,00'] },
  { cells: ['1041', 'Bia', '3', 'R$ 210,00'] },
  { cells: ['1042', 'Marina', '3', 'R$ 156,00'], className: 'bg-(--sheet-new-row) text-(--phone-positive)' },
]

function Planilha() {
  return (
    <Phone className="bg-(--phone-card)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3] whitespace-nowrap">
        <p className="text-[12.5px] font-medium text-(--phone-ink)">Pedidos · dezembro</p>
        <p className="rounded-[6px] bg-(--phone-positive-subtle) px-[7px] py-0.5 text-[9.5px] font-medium text-(--phone-positive)">salvo agora</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-3.5 px-2.5 pt-0.5">
        <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-(--sheet-line)">
          {rows.map((row) => (
            <div key={row.cells[0]} className={cn('flex w-full text-(--phone-ink)', row.className)}>
              {row.cells.map((cell, i) => (
                <p
                  key={columns[i]}
                  className={cn(
                    'shrink-0 border-[0.5px] border-(--sheet-line) py-[7px] pr-1 pl-1.5 leading-[1.3] whitespace-nowrap',
                    columns[i],
                    i === 0 ? 'font-mono text-[9.5px] font-normal' : 'text-[10px]',
                  )}
                >
                  {cell}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <p className="text-[11px]/[1.3] font-medium whitespace-nowrap text-(--phone-muted)">Estoque</p>
          <div className="flex w-full items-center justify-between rounded-[12px] bg-(--sheet-card) px-3 py-2 text-[10.5px]/[1.3] whitespace-nowrap">
            <p className="text-(--phone-ink)">SKU-88 · Caneca</p>
            <p className="font-mono text-(--phone-warning)">16 → 14</p>
          </div>
          <div className="flex w-full items-center justify-between rounded-[12px] bg-(--sheet-card) px-3 py-2 text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-ink)">
            <p>SKU-12 · Pano</p>
            <p className="font-mono">31 → 30</p>
          </div>
        </div>
        <p className="w-full text-[10.5px]/[1.3] text-(--phone-muted)">A IA lê o pedido e preenche as colunas.</p>
      </div>
      <Spacer />
    </Phone>
  )
}

function Aviso() {
  return (
    <Phone className="bg-(--team-wallpaper)">
      <StatusBar className="bg-(--phone-card)" />
      <ChatHeader initials="Ed" avatar="bg-(--team-avatar)" name="Equipe da loja" status="bot + 4 pessoas" />
      <Spacer />
      <div className="flex w-full shrink-0 flex-col gap-1.5 px-2.5 pt-2.5 pb-1">
        <Bubble className="w-[166px]">
          <p className="text-[9.5px] font-medium whitespace-nowrap text-(--phone-navy)">Bot da loja</p>
          <p>Pedido #1042 na planilha · 3 itens · R$ 156,00</p>
        </Bubble>
        <Bubble className="w-[166px] border border-(--phone-warning)/50">
          <p className="text-[9.5px] font-medium whitespace-nowrap text-(--phone-warning)">Estoque baixo</p>
          <p>Caneca esmaltada (SKU-88) com 14 un. Vale pedir mais.</p>
        </Bubble>
        <div className="flex w-full justify-end">
          <Bubble className="bg-(--team-sent) whitespace-nowrap">Já pedi ao fornecedor.</Bubble>
        </div>
      </div>
      <ChatInput send={enviar} />
    </Phone>
  )
}

export { Pedido, Planilha, Aviso }
