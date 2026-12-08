import { contato } from '@/data/contato'
import { sectionIds } from '@/data/site'
import { ChannelList } from './contato/ChannelList'
import { ContactForm } from './contato/ContactForm'

const titleId = 'contato-titulo'

// Figma "Contato · faixa clara" (95:909 desktop, 127:2117 mobile): pitch and channels on the light band, form beside them.
export function Contato() {
  return (
    <section id={sectionIds.contato} aria-labelledby={titleId} className="bg-bg-inverse pt-16 pb-18 lg:py-30">
      <div className="secao-container flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex flex-col gap-6 lg:w-120 lg:shrink-0">
          <p className="text-eyebrow text-text-on-light-secondary">{contato.eyebrow}</p>
          <h2 id={titleId} className="text-display-section-mobile text-text-inverse lg:text-display-section">
            {contato.title}
          </h2>
          <p className="text-body-l text-text-on-light-secondary">{contato.lead}</p>
          <ChannelList />
        </div>
        <div className="lg:min-w-0 lg:flex-1">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
