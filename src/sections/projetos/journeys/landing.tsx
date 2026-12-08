import { Phone, Spacer, StatusBar, Tap } from '../Phone'
import { Chip, Field, ScreenButton } from './parts'
import movel from '@/assets/projetos/landing/movel.svg'
import lupa from '@/assets/projetos/landing/lupa.svg'
import mapa from '@/assets/projetos/landing/mapa.svg'

// Figma "Case Screen/Landing/*" (the joinery's landing page) and its taps from the journey frame 118:1273.

function SkeletonResult() {
  return (
    <div className="flex flex-col gap-1.5 pt-1.5">
      <div className="h-1.5 w-[90px] rounded-[3px] bg-(--landing-skeleton)" />
      <div className="h-2 w-[170px] rounded-[4px] bg-(--landing-skeleton)" />
      <div className="h-1.5 w-[130px] rounded-[3px] bg-(--landing-skeleton)" />
    </div>
  )
}

function Busca() {
  return (
    <Phone className="bg-(--phone-card)">
      <StatusBar />
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-3.5 pt-2">
        <div className="flex w-full items-center gap-2 rounded-[20px] bg-(--landing-search) px-3 py-[9px]">
          <img src={lupa} alt="" width={12} height={12} className="size-3 shrink-0" />
          <p className="text-[12px]/[1.3] whitespace-nowrap text-(--phone-ink)">marcenaria campinas</p>
        </div>
        <div className="flex gap-3.5 text-[11px]/[1.3] whitespace-nowrap">
          <p className="font-medium text-(--phone-ink)">Todas</p>
          <p className="text-(--phone-muted)">Mapas</p>
          <p className="text-(--phone-muted)">Imagens</p>
        </div>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-3 px-3.5 pt-3">
        <p className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">Empresas perto de você</p>
        <img src={mapa} alt="" width={196} height={84} className="h-[84px] w-[196px] shrink-0" />
        <div className="flex w-full flex-col gap-1 rounded-[12px] border-[1.5px] border-(--phone-positive) bg-(--phone-card) px-3 py-2.5">
          <p className="font-mono text-[10px]/[1.3] whitespace-nowrap text-(--phone-positive)">aroeiramarcenaria.com.br</p>
          <p className="text-[13px]/[1.3] font-medium text-(--phone-ink)">Marcenaria Aroeira · Móveis sob medida</p>
          <p className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">Nota 4,9 · Campinas · Aberto agora</p>
          <div className="flex gap-1.5 pt-1">
            <Chip label="Site" />
            <Chip label="Rotas" />
            <Chip label="Ligar" />
          </div>
        </div>
        <SkeletonResult />
        <SkeletonResult />
      </div>
      <Spacer />
      <Tap at={0.1286} className="top-[258.5px] left-[95px]" />
    </Phone>
  )
}

function Pagina() {
  return (
    <Phone className="bg-(--landing-paper)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center justify-between px-4 py-2 leading-[1.3] whitespace-nowrap">
        <p className="text-[15px] font-semibold tracking-[-0.3px] text-(--phone-ink)">Aroeira</p>
        <p className="text-[11px] font-medium text-(--landing-wood)">Orçamento</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-2.5 px-3.5">
        <div className="relative h-[140px] w-[196px] shrink-0 overflow-hidden rounded-[14px]">
          <img src={movel} alt="" width={196} height={196} className="absolute top-[-28px] left-0 size-[196px] max-w-none" />
        </div>
        <p className="text-[17px]/[1.2] font-semibold tracking-[-0.17px] text-(--phone-ink)">Móveis sob medida em madeira maciça</p>
        <p className="text-[11px]/[1.3] text-(--phone-muted)">Projeto, fabricação e montagem em Campinas e região.</p>
        <div className="flex gap-1.5">
          <Chip label="Cozinhas" />
          <Chip label="Armários" />
        </div>
      </div>
      <Spacer />
      <ScreenButton label="Pedir orçamento" className="bg-(--landing-wood)" />
      <Tap at={0.4429} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

function Orcamento() {
  return (
    <Phone className="bg-(--landing-paper)">
      <StatusBar />
      <div className="flex w-full shrink-0 items-center px-4 py-2">
        <p className="text-[12px]/[1.3] whitespace-pre text-(--phone-muted)">{'‹  Pedir orçamento'}</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-3 px-3.5 pt-1">
        <div className="flex flex-col gap-1.5">
          <p className="text-[10.5px]/[1.3] whitespace-nowrap text-(--phone-muted)">O que você precisa?</p>
          <div className="flex gap-1.5">
            <Chip label="Cozinha" className="border-(--landing-wood) bg-(--landing-wood) text-(--phone-card)" />
            <Chip label="Armário" />
            <Chip label="Outro" />
          </div>
        </div>
        <Field label="Medidas aproximadas" line="border-(--phone-line)">
          <p className="whitespace-nowrap">3,20 m × 2,60 m</p>
        </Field>
        <Field label="Foto do espaço" line="border-(--phone-line)" className="gap-2">
          <img src={movel} alt="" width={26} height={26} className="size-[26px] shrink-0" />
          <p className="whitespace-nowrap">cozinha.jpg</p>
        </Field>
        <Field label="WhatsApp" line="border-(--phone-line)">
          <p className="whitespace-nowrap">(19) 9 ••••-••••</p>
        </Field>
      </div>
      <Spacer />
      <ScreenButton label="Enviar pedido" className="bg-(--landing-wood)" />
      <Tap at={0.7143} className="top-[414.5px] left-[95px]" />
    </Phone>
  )
}

export { Busca, Pagina, Orcamento }
