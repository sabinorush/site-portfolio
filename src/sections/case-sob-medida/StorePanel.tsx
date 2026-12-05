import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { PanelHeader } from '@/components/PanelHeader'
import type { StoreMock } from '@/data/case-sob-medida'
import { cn } from '@/lib/utils'
import bone from './assets/bone.svg'
import camiseta from './assets/camiseta.svg'
import mochila from './assets/mochila.svg'
import radioOff from './assets/radio-off.svg'
import radioOn from './assets/radio-on.svg'
import tenis from './assets/tenis.svg'
import { KpiRow, type Kpi } from './KpiRow'
import { productBackground, storePalette } from './store-palette'

const illustrations = { tenis, mochila, camiseta, bone }

type Tab = 'vitrine' | 'checkout'
const tabOrder: Tab[] = ['vitrine', 'checkout']

/*
  "Telas da loja" panel (Figma 9:234, Checkout state 14:232). Same frame as Panel, but the header meta
  "Vitrine · Checkout" is a tab list that switches the store screen below it.
*/
export function StorePanel({ title, mock, kpis }: { title: string; mock: StoreMock; kpis: Kpi[] }) {
  const [tab, setTab] = useState<Tab>('vitrine')
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ vitrine: null, checkout: null })
  const id = useId()

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const next = tabOrder[(tabOrder.indexOf(tab) + 1) % tabOrder.length]
    setTab(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="flex flex-col overflow-hidden rounded-lg border border-border-default bg-bg-surface lg:min-w-0 lg:flex-1">
      <div className="flex w-full items-center gap-3 border-b border-border-default pr-4">
        <PanelHeader titleAs="h4" title={title} className="min-w-0 flex-1 border-b-0 pr-0" />
        <div role="tablist" aria-label={title} className="flex shrink-0 items-center gap-1 text-caption text-text-secondary">
          {tabOrder.map((t, i) => (
            <span key={t} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">·</span>}
              <button
                ref={(el) => {
                  tabRefs.current[t] = el
                }}
                type="button"
                role="tab"
                id={`${id}-${t}`}
                aria-selected={tab === t}
                aria-controls={`${id}-panel`}
                tabIndex={tab === t ? 0 : -1}
                onClick={() => setTab(t)}
                onKeyDown={onKeyDown}
                className={cn(
                  '-mx-1 -my-1 cursor-pointer rounded-sm px-1 py-1 transition-colors duration-200',
                  tab === t ? 'text-text-primary underline underline-offset-4' : 'hover:text-text-primary',
                )}
              >
                {mock.tabs[t]}
              </button>
            </span>
          ))}
        </div>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`} style={storePalette}>
        {tab === 'vitrine' ? <Vitrine data={mock.vitrine} /> : <Checkout data={mock.checkout} />}
      </div>
      <KpiRow kpis={kpis} />
    </section>
  )
}

function Vitrine({ data }: { data: StoreMock['vitrine'] }) {
  return (
    <div className="flex flex-col gap-2.5 bg-(--store-bg) p-4 text-(--store-ink)">
      <div className="flex items-start justify-between gap-3">
        <p className="text-body-s-medium">{data.heading}</p>
        <p className="text-caption underline">{data.seeAll}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-3 lg:grid-cols-4 lg:gap-2.5">
        {data.products.map((product) => (
          <li key={product.id} className="flex min-w-0 flex-col gap-0.5">
            <div className={cn('relative flex h-35 items-center justify-center overflow-hidden', productBackground[product.id])}>
              <img src={illustrations[product.id]} alt="" width={112} height={70} className="block" />
              {product.badge && (
                <span
                  className={cn(
                    'absolute top-1.5 left-1.5 px-1.5 py-px text-caption whitespace-nowrap text-(--store-paper)',
                    product.badge.tone === 'sale' ? 'bg-(--store-sale)' : 'bg-(--store-ink)',
                  )}
                >
                  {product.badge.label}
                </span>
              )}
            </div>
            <p className="text-body-s-medium">{product.name}</p>
            <p className="text-caption">{product.price}</p>
            <p className="text-caption text-(--store-muted)">{product.options}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Checkout({ data }: { data: StoreMock['checkout'] }) {
  return (
    <div className="flex flex-col gap-4 bg-(--store-bg) p-4 text-(--store-ink) lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-heading-h3">{data.heading}</p>
        <ul className="flex flex-col gap-2">
          {data.options.map((option) => (
            <li
              key={option.name}
              className={cn(
                'flex items-center gap-2.5 bg-(--store-paper) px-2.5 py-2.25',
                option.selected ? 'border-2 border-(--store-ink)' : 'border border-(--store-line)',
              )}
            >
              <img src={option.selected ? radioOn : radioOff} alt="" width={14} height={14} className="block shrink-0" />
              <div className="flex min-w-0 flex-col">
                <p className="text-body-s-medium">
                  {option.name}
                  {option.selected && <span className="sr-only"> ({data.selectedLabel})</span>}
                </p>
                <p className={cn('text-caption', option.positive ? 'text-(--store-positive)' : 'text-(--store-muted-strong)')}>
                  {option.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="bg-(--store-ink) py-2.5 text-center text-body-s-medium text-(--store-paper)">{data.action}</p>
      </div>
      <div className="flex w-full shrink-0 flex-col gap-1.5 border border-(--store-line) bg-(--store-paper) p-3 lg:w-70">
        <p className="text-body-m-medium">{data.summary.heading}</p>
        <dl className="flex flex-col gap-1.5">
          {data.summary.lines.map((line) => (
            <div key={line.label} className={cn('flex justify-between gap-3 text-body-s', line.positive && 'text-(--store-positive)')}>
              <dt>{line.label}</dt>
              <dd className="whitespace-nowrap">{line.value}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-3 text-body-m-medium">
            <dt>{data.summary.total.label}</dt>
            <dd className="whitespace-nowrap">{data.summary.total.value}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
