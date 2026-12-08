import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import dotWindow from '@/assets/projetos/previews/dot-window.svg'
import dotLive from '@/assets/projetos/previews/dot-live.svg'
import camiseta from '@/assets/projetos/loja/camiseta.svg'
import tenis from '@/assets/projetos/loja/tenis.svg'
import bone from '@/assets/projetos/loja/bone.svg'

const WIDTH = 372

type PreviewProps = { className?: string }

/*
  Draws a preview at its Figma size (372 x 232) and scales it to the width its wrapper gives, keeping the
  proportion: the grid uses it at full size, the mobile list at 0.32 and the hero chat at 0.3. The layout
  width is read (not the bounding box), so transforms on ancestors do not change the scale.
*/
function Scaled({ className, children }: PreviewProps & { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)

  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return
    const update = () => setScale(parseFloat(getComputedStyle(box).width) / WIDTH)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className={cn('relative aspect-[372/232] w-[372px] shrink-0 overflow-hidden', className)}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ transform: `scale(${scale ?? 1})`, visibility: scale === null ? 'hidden' : undefined }}
      >
        {children}
      </div>
    </div>
  )
}

// Figma "Project Preview/*" (100:9 to 100:93 and 113:1499): the 372 × 232 thumbnail of each project.

function Frame({ bar, children, bodyClassName }: { bar: ReactNode; children: ReactNode; bodyClassName: string }) {
  return (
    <div className="flex h-[232px] w-[372px] shrink-0 flex-col overflow-hidden rounded-md border border-border-default bg-bg-surface">
      <div className="flex w-full shrink-0 items-center gap-1.5 border-b border-border-default px-3.5 py-2.5">{bar}</div>
      <div className={cn('flex min-h-0 w-full flex-1 overflow-hidden', bodyClassName)}>{children}</div>
    </div>
  )
}

// A browser bar: three window dots and the address.
function BrowserBar({ address }: { address: string }) {
  return (
    <>
      {[0, 1, 2].map((dot) => (
        <img key={dot} src={dotWindow} alt="" width={8} height={8} className="size-2 shrink-0" />
      ))}
      <p className="shrink-0 rounded-full bg-bg-inset px-2.5 py-[3px] text-mono-s whitespace-nowrap text-text-secondary">{address}</p>
    </>
  )
}

// An app bar: a title on the left and a mono note on the right.
function AppBar({ title, note, live = false }: { title: string; note: string; live?: boolean }) {
  return (
    <>
      {live && <img src={dotLive} alt="" width={7} height={7} className="size-[7px] shrink-0" />}
      <p className="min-w-0 flex-1 text-caption text-text-primary">{title}</p>
      <p className="shrink-0 text-mono-s whitespace-nowrap text-text-secondary">{note}</p>
    </>
  )
}

function Bar({ className }: { className: string }) {
  return <div className={cn('shrink-0 rounded-[3px] bg-bg-raised', className)} />
}

function LandingArt() {
  return (
    <Frame bar={<BrowserBar address="google.com · marcenaria em campinas" />} bodyClassName="flex-col gap-2 p-3.5">
      <div className="flex w-full flex-col gap-0.5 rounded-sm border border-border-accent bg-bg-accent-subtle px-2.5 py-2">
        <p className="text-mono-s whitespace-nowrap text-text-accent">aroeiramarcenaria.com.br</p>
        <p className="text-body-s-medium text-text-primary">Marcenaria Aroeira · Móveis sob medida</p>
        <p className="text-caption whitespace-nowrap text-text-secondary">★ 4,9 · Campinas · Aberto agora</p>
      </div>
      <div className="flex w-full flex-col gap-1.5 px-2.5 py-2">
        <Bar className="h-2 w-[120px]" />
        <Bar className="h-2 w-[280px]" />
      </div>
      <div className="flex w-full flex-col gap-1.5 px-2.5 py-2">
        <Bar className="h-2 w-[90px]" />
        <Bar className="h-2 w-[240px]" />
      </div>
    </Frame>
  )
}

function RedesignArt() {
  return (
    <Frame bar={<BrowserBar address="padariatrigofino.com.br" />} bodyClassName="items-start">
      <div className="flex h-full min-w-0 flex-1 flex-col gap-1.5 bg-bg-inset p-3">
        <p className="text-mono-s whitespace-nowrap text-text-secondary">antes</p>
        {['w-[140px]', 'w-[100px]', 'w-[150px]', 'w-20', 'w-[130px]', 'w-[60px]', 'w-[120px]'].map((width) => (
          <Bar key={width} className={cn('h-[7px]', width)} />
        ))}
        <div className="flex gap-1.5">
          <Bar className="h-[30px] w-10" />
          <Bar className="h-[30px] w-10" />
          <Bar className="h-[30px] w-10" />
        </div>
      </div>
      <div className="flex h-full min-w-0 flex-1 flex-col items-start gap-2 px-3.5 py-3">
        <p className="text-mono-s whitespace-nowrap text-text-accent">depois</p>
        <p className="text-[20px]/[1.05] font-semibold tracking-[-0.4px] text-text-primary">Pão quente às 7h.</p>
        <p className="text-caption text-text-secondary">Encomendas pelo site, retirada no balcão.</p>
        <p className="rounded-full bg-bg-accent px-3 py-1.5 text-caption whitespace-nowrap text-text-on-accent">Fazer pedido</p>
      </div>
    </Frame>
  )
}

function ChatBubble({ mine = false, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <div className={cn('flex w-full', mine && 'justify-end')}>
      <p
        className={cn(
          'rounded-md px-2.5 py-1.5 text-caption text-text-primary',
          mine ? 'border border-border-accent bg-bg-accent-subtle' : 'bg-bg-raised',
        )}
      >
        {children}
      </p>
    </div>
  )
}

function WhatsappArt() {
  return (
    <Frame bar={<AppBar title="Clínica Sorriso · WhatsApp" note="21:47" live />} bodyClassName="flex-col gap-2 px-3.5 py-3">
      <ChatBubble>Vocês fazem clareamento?</ChatBubble>
      <ChatBubble mine>
        <span className="block w-[230px]">Fazemos sim. Quer agendar? Sábado tenho 9h.</span>
      </ChatBubble>
      <ChatBubble>9h</ChatBubble>
      <ChatBubble mine>Pronto! Sábado às 9h.</ChatBubble>
    </Frame>
  )
}

const runs = [
  { time: '08:02', call: 'pedido_recebido(#1042)', result: '→ loja' },
  { time: '08:02', call: 'planilha.adicionar_linha()', result: '→ ok' },
  { time: '08:02', call: 'estoque.baixar("SKU-88")', result: '→ 14' },
  { time: '08:03', call: 'avisar_equipe(telegram)', result: '→ ok' },
] as const

function AutomacaoArt() {
  return (
    <Frame bar={<AppBar title="execução · pedidos" note="4 passos · 1,2 s" />} bodyClassName="flex-col gap-2.5 p-3.5">
      {runs.map((run) => (
        <p key={run.call} className="flex w-full gap-2.5 text-mono-s whitespace-nowrap">
          <span className="text-text-secondary">{run.time}</span>
          <span className="text-text-accent">{run.call}</span>
          <span className="text-text-secondary">{run.result}</span>
        </p>
      ))}
    </Frame>
  )
}

function Lead({ name, hot = false }: { name: string; hot?: boolean }) {
  if (hot) {
    return (
      <div className="flex w-full flex-col gap-1 rounded-sm border border-border-accent bg-bg-accent-subtle p-2">
        <p className="text-caption text-text-primary">{name}</p>
        <p className="text-mono-s whitespace-nowrap text-text-accent">IA · quente</p>
      </div>
    )
  }
  return (
    <div className="flex w-full flex-col gap-1 rounded-sm bg-bg-raised p-2">
      <p className="text-caption text-text-primary">{name}</p>
      <Bar className="h-1.5 w-[50px]" />
    </div>
  )
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full min-w-0 flex-1 flex-col gap-1.5">
      <p className="text-mono-s whitespace-nowrap text-text-secondary">{title}</p>
      {children}
    </div>
  )
}

function CrmArt() {
  return (
    <Frame bar={<AppBar title="CRM · funil de vendas" note="hoje" />} bodyClassName="items-start gap-2 p-3">
      <Column title="Novo">
        <Lead name="Ana · site" />
        <Lead name="Marcos · site" />
      </Column>
      <Column title="Qualificado">
        <Lead name="Lead do site" hot />
        <Lead name="Paula · indicação" />
      </Column>
      <Column title="Proposta">
        <Lead name="Rui · site" />
      </Column>
    </Frame>
  )
}

const products = [
  { art: camiseta, name: 'Camiseta', price: 'R$ 79,90' },
  { art: tenis, name: 'Tênis', price: 'R$ 399,90' },
  { art: bone, name: 'Boné', price: 'R$ 119,90' },
] as const

function LojaArt() {
  return (
    <Frame bar={<BrowserBar address="loja.exemplo.com.br · novidades" />} bodyClassName="items-start gap-2.5 p-3.5">
      {products.map((product) => (
        <div key={product.name} className="flex min-w-0 flex-1 flex-col gap-1.5">
          <img src={product.art} alt="" width={104} height={104} className="size-[104px] shrink-0" />
          <p className="text-[13px]/normal font-medium whitespace-nowrap text-text-primary">{product.name}</p>
          <p className="font-mono text-[11.5px]/normal whitespace-nowrap text-text-secondary">{product.price}</p>
        </div>
      ))}
    </Frame>
  )
}

export function LandingPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <LandingArt />
    </Scaled>
  )
}

export function RedesignPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <RedesignArt />
    </Scaled>
  )
}

export function WhatsappPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <WhatsappArt />
    </Scaled>
  )
}

export function AutomacaoPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <AutomacaoArt />
    </Scaled>
  )
}

export function CrmPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <CrmArt />
    </Scaled>
  )
}

export function LojaPreview({ className }: PreviewProps) {
  return (
    <Scaled className={className}>
      <LojaArt />
    </Scaled>
  )
}
