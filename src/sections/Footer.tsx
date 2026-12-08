import { Fragment } from 'react'
import { footer } from '@/data/footer'
import { trackClick } from '@/lib/analytics'

// Figma "Footer" (95:956 desktop, 127:2149 mobile): signature and profile links, in one row on desktop.
export function Footer() {
  return (
    <footer className="border-t border-border-default py-6 text-body-s text-text-secondary">
      <div className="secao-container flex flex-col gap-1.5 lg:flex-row lg:items-start lg:justify-between">
        <p>{footer.signature}</p>
        <p className="underline">
          {footer.links.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && footer.separator}
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                {...trackClick(link.event, 'rodape')}
                className="rounded-sm transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            </Fragment>
          ))}
        </p>
      </div>
    </footer>
  )
}
