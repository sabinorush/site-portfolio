import { Phone, Spacer, StatusBar, Tap } from '../Phone'
import { Chip, ScreenButton } from './parts'
import pao from '@/assets/projetos/redesign/pao.svg'
import carregando from '@/assets/projetos/redesign/carregando.svg'

// Figma "Case Screen/Redesign/*" (the bakery's old and new site) and its taps from the journey frame 120:1657.

function Antes() {
  return (
    <Phone className="bg-(--phone-card)">
      <StatusBar />
      <p className="w-full shrink-0 bg-(--old-site-banner) px-2.5 py-[7px] text-center text-[10px]/[1.3] font-semibold text-(--old-site-alert)">
        BEM-VINDO À PADARIA TRIGO FINO!!!
      </p>
      <div className="flex w-full shrink-0 flex-col gap-2 px-3.5 pt-2 text-[9px]/[1.3]">
        <p className="text-center text-(--old-site-link) underline">Home | Quem somos | Galeria | Notícias | Links | Contato</p>
        <div className="flex h-28 w-full shrink-0 flex-col items-center justify-center gap-1.5 bg-(--old-site-image)">
          <img src={carregando} alt="" width={18} height={17.9432} className="h-[17.9432px] w-[18px]" />
          <p className="text-[9.5px] whitespace-nowrap text-(--old-site-caption)">carregando imagem…</p>
        </div>
        <p className="text-(--old-site-text)">
          A Padaria Trigo Fino foi fundada em 1998 e desde então oferece aos seus clientes os melhores produtos da região, com
          qualidade e tradição…
        </p>
        <div className="flex gap-1.5">
          <div className="h-11 w-[61px] bg-(--old-site-thumb)" />
          <div className="h-11 w-[61px] bg-(--old-site-thumb)" />
          <div className="h-11 w-[61px] bg-(--old-site-thumb)" />
        </div>
        <div className="h-1.5 w-[180px] rounded-[3px] bg-(--old-site-line)" />
        <div className="h-1.5 w-[150px] rounded-[3px] bg-(--old-site-line)" />
        <div className="h-1.5 w-[170px] rounded-[3px] bg-(--old-site-line)" />
        <p className="text-[9.5px] whitespace-nowrap text-(--old-site-text)">Horário? Veja na página Contato.</p>
        <p className="text-[9.5px] font-semibold whitespace-nowrap text-(--old-site-alert)">Encomendas somente por telefone.</p>
      </div>
      <Spacer />
    </Phone>
  )
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-(--phone-muted)">{label}</p>
      <p className="font-medium text-(--phone-ink)">{value}</p>
    </div>
  )
}

function Depois() {
  return (
    <Phone className="bg-(--bakery-paper)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3] whitespace-nowrap">
        <p className="text-[15px] font-semibold tracking-[-0.3px] text-(--bakery-brown)">Trigo Fino</p>
        <p className="rounded-[10px] bg-(--phone-positive-subtle) px-2 py-[3px] text-[10px] font-medium text-(--phone-positive)">Aberto · até 20h</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-3.5">
        <div className="relative h-32 w-[196px] shrink-0 overflow-hidden rounded-[14px]">
          <img src={pao} alt="" width={196} height={196} className="absolute top-[-34px] left-0 size-[196px] max-w-none" />
        </div>
        <p className="text-[21px]/[1.15] font-semibold tracking-[-0.42px] text-(--phone-ink)">Pão quente às 7h.</p>
        <p className="text-[11.5px]/[1.3] text-(--phone-muted)">Encomendas pelo site, retirada no balcão.</p>
        <div className="flex w-full flex-col gap-1.5 rounded-[12px] bg-(--phone-card) px-3 py-2.5 text-[11px]/[1.3] whitespace-nowrap">
          <InfoLine label="Hoje" value="6h às 20h" />
          <InfoLine label="Endereço" value="Rua do Trigo, 120" />
        </div>
      </div>
      <Spacer />
      <ScreenButton label="Fazer pedido" className="bg-(--bakery-brown)" />
      <Tap at={0.4429} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

function Item({ name, price, quantity }: { name: string; price: string; quantity: number }) {
  return (
    <div className="flex w-full items-center gap-2.5 rounded-[14px] bg-(--phone-card) py-2 pr-2.5 pl-2">
      <img src={pao} alt="" width={44} height={44} className="size-11 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.3]">
        <p className="text-[11.5px] font-medium text-(--phone-ink)">{name}</p>
        <p className="text-[11px] whitespace-nowrap text-(--phone-muted)">{price}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2 rounded-[10px] border border-(--phone-line) px-2 py-1 text-[11px]/[1.3] whitespace-nowrap">
        <p className="text-(--phone-muted)">−</p>
        <p className="font-medium text-(--phone-ink)">{quantity}</p>
        <p className="text-(--phone-muted)">+</p>
      </div>
    </div>
  )
}

function Encomenda() {
  return (
    <Phone className="bg-(--bakery-paper)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3]">
        <p className="text-[12px] whitespace-pre text-(--phone-muted)">{'‹  Encomenda'}</p>
        <p className="text-[11px] font-medium whitespace-nowrap text-(--bakery-brown)">3 itens</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-3.5 pt-1">
        <Item name="Pão natural" price="R$ 24,00" quantity={1} />
        <Item name="Pão de azeite" price="R$ 14,00" quantity={2} />
        <div className="flex flex-col gap-1.5 pt-0.5">
          <p className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">Retirada no balcão</p>
          <div className="flex gap-1.5">
            <Chip label="Sáb 7h" className="border-(--bakery-brown) bg-(--bakery-brown) text-(--phone-card)" />
            <Chip label="Sáb 9h" />
            <Chip label="Sáb 11h" />
          </div>
        </div>
        <div className="flex w-full items-center justify-between leading-[1.3] whitespace-nowrap text-(--phone-ink)">
          <p className="text-[13px] font-medium">Total</p>
          <p className="text-[15px] font-semibold">R$ 52,00</p>
        </div>
      </div>
      <Spacer />
      <ScreenButton label="Encomendar" className="bg-(--bakery-brown)" />
      <Tap at={0.6714} className="top-[226px] left-[26px]" />
      <Tap at={0.7714} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

export { Antes, Depois, Encomenda }
