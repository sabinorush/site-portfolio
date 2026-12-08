import { Phone, Spacer, StatusBar, Tap } from '../Phone'
import { Anim } from '../Anim'
import { POP, track } from '../timeline'
import camiseta from '@/assets/projetos/loja/camiseta.svg'
import tenis from '@/assets/projetos/loja/tenis.svg'
import bone from '@/assets/projetos/loja/bone.svg'
import mochila from '@/assets/projetos/loja/mochila.svg'
import sacola from '@/assets/projetos/loja/sacola.svg'
import cores from '@/assets/projetos/loja/cores.svg'
import radioOn from '@/assets/projetos/loja/radio-on.svg'
import radioOff from '@/assets/projetos/loja/radio-off.svg'
import check from '@/assets/projetos/loja/check.svg'

// Figma "Shop Screen/*" (the example shop's app) and its keyframes from the "Jornada da compra" frame (112:1633).

function ShopBar({ back, count }: { back: string; count?: number }) {
  return (
    <div className="flex w-full shrink-0 items-center justify-between px-4 py-2">
      <p className="text-[12px]/[1.3] whitespace-pre text-(--phone-muted)">{`‹  ${back}`}</p>
      <div className="flex items-center gap-1">
        <img src={sacola} alt="" width={16} height={16} className="size-4" />
        {count !== undefined && (
          <p className="rounded-[8px] bg-(--phone-ink) px-[5px] py-px text-[10px]/[1.3] font-semibold text-(--phone-card)">{count}</p>
        )}
      </div>
    </div>
  )
}

function ShopButton({ label, outline = false }: { label: string; outline?: boolean }) {
  return (
    <div className="w-full shrink-0 px-3.5 pb-4">
      <p
        className={
          outline
            ? 'w-full rounded-[12px] border border-(--phone-ink)/25 py-3 text-center text-[13px]/[1.3] font-medium text-(--phone-ink)'
            : 'w-full rounded-[12px] bg-(--phone-ink) py-3 text-center text-[13px]/[1.3] font-medium text-(--phone-card)'
        }
      >
        {label}
      </p>
    </div>
  )
}

const sizes = ['P', 'M', 'G', 'GG'] as const

function Produto() {
  return (
    <Phone>
      <StatusBar />
      <ShopBar back="Camisetas" />
      <div className="flex w-full flex-col items-center gap-3 px-3.5">
        <img src={camiseta} alt="" width={176} height={176} className="size-44" />
        <div className="flex w-full flex-col gap-0.5 text-[14px]/[1.3] whitespace-nowrap">
          <p className="font-medium text-(--phone-ink)">Camiseta Básica</p>
          <p className="text-[16px]/[1.3] font-semibold text-(--phone-ink)">R$ 79,90</p>
          <p className="text-[11px]/[1.3] text-(--phone-positive)">R$ 75,90 no PIX</p>
        </div>
        <div className="flex w-full items-center gap-2">
          <p className="text-[11px]/[1.3] text-(--phone-muted)">Terracota</p>
          <img src={cores} alt="" width={66} height={16} className="h-4 w-[66px]" />
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <div className="flex w-full gap-1.5">
            {sizes.map((size) =>
              size === 'M' ? (
                <Anim
                  key={size}
                  className="flex flex-1 items-center justify-center rounded-[8px] border py-1.5"
                  scale={track([0, 0.085, 0.1225, 1], [0.92, 0.92, 1, 1], ['linear', POP, 'linear'])}
                  background={{ from: 'var(--phone-card)', to: 'var(--phone-ink)', track: SELECT_M }}
                  border={{ from: 'var(--phone-line)', to: 'var(--phone-ink)', track: SELECT_M }}
                >
                  <Anim
                    as="p"
                    className="text-[12px]/[1.3] font-medium"
                    color={{ from: 'var(--phone-ink)', to: 'var(--phone-card)', track: SELECT_M }}
                  >
                    {size}
                  </Anim>
                </Anim>
              ) : (
                <p
                  key={size}
                  className="flex-1 rounded-[8px] border border-(--phone-line) bg-(--phone-card) py-1.5 text-center text-[12px]/[1.3] font-medium text-(--phone-ink)"
                >
                  {size}
                </p>
              ),
            )}
          </div>
          <Anim
            as="p"
            className="text-[11px]/[1.3] whitespace-nowrap text-(--phone-warning)"
            opacity={track([0, 0.1063, 0.1313, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])}
            y={track([0, 0.1063, 0.1375, 1], [-6, -6, 0, 0], ['linear', 'easeOut', 'linear'])}
          >
            Últimas 2 no M
          </Anim>
        </div>
      </div>
      <Spacer />
      <ShopButton label="Adicionar à sacola" />
      <Tap at={0.0625} className="top-[345px] left-[69.75px]" />
      <Tap at={0.1625} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

const SELECT_M = track([0, 0.085, 0.1038, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])

const payments = [
  { label: 'PIX', note: '−5% · R$ 75,90', selected: true },
  { label: 'Cartão', note: 'até 3x sem juros', selected: false },
  { label: 'Boleto', note: 'vence em 3 dias', selected: false },
]

function Sacola() {
  return (
    <Phone>
      <StatusBar />
      <ShopBar back="Sacola" count={1} />
      <div className="flex w-full flex-col gap-3.5 px-3.5 pt-1">
        <div className="flex w-full items-center gap-2.5 rounded-[14px] bg-(--phone-card) py-2 pr-2.5 pl-2">
          <img src={camiseta} alt="" width={52} height={52} className="size-[52px]" />
          <div className="flex flex-1 flex-col gap-px text-[12px]/[1.3] whitespace-nowrap">
            <p className="font-medium text-(--phone-ink)">Camiseta Básica</p>
            <p className="text-[10.5px]/[1.3] text-(--phone-muted)">Terracota · M · 1 un.</p>
            <p className="font-medium text-(--phone-ink)">R$ 79,90</p>
          </div>
        </div>
        <p className="text-[11px]/[1.3] font-medium text-(--phone-muted)">Pagamento</p>
        <div className="flex w-full flex-col gap-1.5">
          {payments.map((p) => (
            <div
              key={p.label}
              className={
                p.selected
                  ? 'flex w-full items-center gap-2 rounded-[10px] border-[1.5px] border-(--phone-ink) bg-(--phone-card) px-2.5 py-2'
                  : 'flex w-full items-center gap-2 rounded-[10px] border border-(--phone-line) bg-(--phone-card) px-2.5 py-2'
              }
            >
              <img src={p.selected ? radioOn : radioOff} alt="" width={12} height={12} className="size-3" />
              <div className="flex flex-1 items-center justify-between text-[12px]/[1.3] whitespace-nowrap">
                <p className="font-medium text-(--phone-ink)">{p.label}</p>
                <p className={p.selected ? 'text-[10.5px] text-(--phone-positive)' : 'text-[10.5px] text-(--phone-muted)'}>{p.note}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-full flex-col gap-1 pt-0.5 text-[11px]/[1.3] whitespace-nowrap">
          <div className="flex justify-between text-(--phone-muted)">
            <p>Subtotal</p>
            <p>R$ 79,90</p>
          </div>
          <div className="flex justify-between">
            <p className="text-(--phone-muted)">Desconto PIX</p>
            <p className="text-(--phone-positive)">− R$ 4,00</p>
          </div>
          <div className="flex items-center justify-between text-(--phone-ink)">
            <p className="text-[13px] font-medium">Total</p>
            <p className="text-[15px] font-semibold">R$ 75,90</p>
          </div>
        </div>
      </div>
      <Spacer />
      <ShopButton label="Pagar com PIX" />
      <Tap at={0.4} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

// Each status line lights up in turn: the dot pops from grey to green and the text darkens.
function StatusLine({ at, label, note }: { at: number; label: string; note?: string }) {
  const lit = track([0, at, at + 0.025, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])
  return (
    <>
      <Anim
        className="size-2 shrink-0 rounded-full"
        scale={track([0, at, at + 0.0438, 1], [0.7, 0.7, 1, 1], ['linear', POP, 'linear'])}
        background={{ from: 'var(--phone-pending)', to: 'var(--phone-positive)', track: lit }}
      />
      <Anim as="p" className="text-[11.5px]/[1.3] font-medium whitespace-nowrap" color={{ from: 'var(--phone-faint)', to: 'var(--phone-ink)', track: lit }}>
        {label}
      </Anim>
      {note && (
        <Anim
          as="p"
          className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)"
          opacity={track([0, at + 0.0125, at + 0.0375, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])}
        >
          {note}
        </Anim>
      )}
    </>
  )
}

function Pedido() {
  return (
    <Phone>
      <StatusBar />
      <ShopBar back="Pedido" />
      <div className="flex w-full flex-col gap-3 px-3.5 pt-0.5">
        <div className="flex w-full flex-col items-center gap-1.5">
          <Anim
            className="relative size-[52px] overflow-hidden rounded-[26px] bg-(--phone-positive)"
            opacity={track([0, 0.5125, 0.5313, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])}
            scale={track([0, 0.5125, 0.5625, 1], [0.4, 0.4, 1, 1], ['linear', POP, 'linear'])}
          >
            <Anim
              className="absolute top-[16.75px] left-[13.75px] h-[18.5px] w-[24.5px]"
              reveal={track([0, 0.544, 0.588, 1], [0, 0, 1, 1], ['linear', 'easeOut', 'linear'])}
            >
              <img src={check} alt="" width={24.5} height={18.5} className="block h-[18.5px] w-[24.5px]" />
            </Anim>
          </Anim>
          <p className="text-[16px]/[1.3] font-semibold whitespace-nowrap text-(--phone-ink)">Pedido confirmado</p>
          <p className="font-mono text-[11px]/[1.3] whitespace-nowrap text-(--phone-muted)">#1043 · PIX pago</p>
        </div>
        <div className="flex w-full items-center gap-2.5 rounded-[14px] bg-(--phone-card) py-2 pr-2.5 pl-2">
          <img src={camiseta} alt="" width={40} height={40} className="size-10" />
          <div className="flex flex-1 flex-col gap-px text-[12px]/[1.3] whitespace-nowrap">
            <p className="font-medium text-(--phone-ink)">Camiseta Básica · M</p>
            <p className="text-[11px] text-(--phone-muted)">R$ 75,90</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-1.5 pl-1">
          <div className="flex items-center gap-2">
            <StatusLine at={0.6} label="Pagamento aprovado" note="agora" />
          </div>
          <div className="flex items-center gap-2">
            <StatusLine at={0.675} label="Separando o pedido" />
          </div>
          <Anim className="relative flex items-center gap-2" x={track([0, 0.75, 0.765, 0.7875, 1], [0, 0, 3, 0, 0], ['linear', 'easeOut', 'easeInOut', 'linear'])}>
            <StatusLine at={0.75} label="Enviado" />
            <Anim
              aria-hidden
              className="absolute top-[3.5px] left-0 size-2 rounded-full border-[1.5px] border-(--phone-positive)"
              opacity={track([0, 0.755, 0.7563, 0.8313, 1], [0, 0, 0.9, 0, 0], ['linear', 'linear', 'easeOut', 'linear'])}
              scale={track([0, 0.7563, 0.8313, 1], [1, 1, 3.2, 3.2], ['linear', 'easeOut', 'linear'])}
            />
          </Anim>
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <p className="text-[11px]/[1.3] font-medium text-(--phone-muted)">Combina com</p>
          <div className="flex w-full gap-2">
            {[tenis, bone, mochila].map((art) => (
              <img key={art} src={art} alt="" width={52} height={52} className="size-[52px]" />
            ))}
          </div>
        </div>
      </div>
      <Spacer />
      <ShopButton label="Continuar comprando" outline />
    </Phone>
  )
}

export { Produto, Sacola, Pedido }
