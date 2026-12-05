import { Button } from '@/components/Button'
import { LogRow } from '@/components/LogRow'
import { Panel } from '@/components/Panel'
import type { CrmMock, LocalSiteMock, LogMock, Solution } from '@/data/case-sob-medida'
import { KpiRow } from './KpiRow'
import { StorePanel } from './StorePanel'

// Left panel of the "Produto" band: what the client's customer sees, then three short facts.
export function ProductPanel({ product }: { product: Solution['product'] }) {
  const { mock } = product
  if (mock.kind === 'store') return <StorePanel title={product.title} mock={mock} kpis={product.kpis} />

  return (
    <Panel title={product.title} meta={product.meta} className="lg:min-w-0 lg:flex-1">
      {mock.kind === 'local-site' && <LocalSite mock={mock} />}
      {mock.kind === 'crm' && <Crm mock={mock} />}
      {mock.kind === 'log' && <Log mock={mock} />}
      <KpiRow kpis={product.kpis} />
    </Panel>
  )
}

// Figma 33:135: the Google result next to the page as it opens on the phone.
function LocalSite({ mock: { search, page } }: { mock: LocalSiteMock }) {
  return (
    <div className="flex flex-1 flex-col gap-3 p-4 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-3 rounded-md border border-border-default bg-bg-inset p-3.5 break-words">
        <p className="rounded-full border border-border-strong px-3 py-2 text-mono-s text-text-primary">{search.query}</p>
        <div className="flex flex-col gap-0.5">
          <p className="text-caption text-text-secondary">{search.url}</p>
          <p className="text-body-m-medium text-text-info">{search.title}</p>
          <p className="text-body-s text-text-secondary">{search.description}</p>
        </div>
        <p className="text-caption text-text-secondary">{search.address}</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-lg border border-border-default bg-bg-raised p-3.5 break-words">
        <p className="text-heading-card text-text-primary">{page.name}</p>
        <p className="text-caption text-text-secondary">{page.info}</p>
        <ul className="flex flex-col gap-2">
          {page.services.map((service) => (
            <li key={service.name} className="flex items-start justify-between gap-3">
              <span className="text-body-s text-text-primary">{service.name}</span>
              <span className="text-mono-s whitespace-nowrap text-text-secondary">{service.price}</span>
            </li>
          ))}
        </ul>
        {/* Picture of the client's page: its buttons are not actions of this site. */}
        <div inert className="flex flex-col gap-2">
          <Button label={page.primaryAction} className="w-full" />
          <Button label={page.secondaryAction} variant="secondary" className="w-full" />
        </div>
      </div>
    </div>
  )
}

// Figma 34:210: the landing page form next to the lead it creates in the CRM.
function Crm({ mock: { landing, lead } }: { mock: CrmMock }) {
  return (
    <div className="flex flex-1 flex-col gap-3 p-4 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-lg border border-border-default bg-bg-raised p-3.5 break-words">
        <p className="text-caption text-text-accent">{landing.eyebrow}</p>
        <p className="text-heading-card text-text-primary">{landing.title}</p>
        {landing.fields.map((field) => (
          <p key={field} className="rounded-sm border border-border-strong bg-bg-inset px-3 py-2 text-caption text-text-secondary">
            {field}
          </p>
        ))}
        <div inert>
          <Button label={landing.action} className="w-full" />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-lg border border-border-accent bg-bg-accent-subtle p-3.5 break-words">
        <p className="text-caption text-text-accent">{lead.heading}</p>
        <p className="text-body-m-medium text-text-primary">{lead.name}</p>
        {lead.details.map((detail) => (
          <p key={detail} className="text-mono-s text-text-secondary">
            {detail}
          </p>
        ))}
      </div>
    </div>
  )
}

// Figma 35:321: one order's run, step by step.
function Log({ mock }: { mock: LogMock }) {
  return (
    <ol className="flex flex-1 flex-col gap-4 px-4 py-4.5">
      {mock.rows.map((row, i) => (
        <li key={i}>
          <LogRow time={row.time} text={row.text} />
        </li>
      ))}
    </ol>
  )
}
