import { Container } from '@/components/Container'
import { footer } from '@/data/page'
import { RichText } from './page/RichText'

// Figma "Footer" (10:432 desktop, 11:324 mobile): signature and profile links, in one row on desktop.
export function Footer() {
  return (
    <footer className="border-t border-border-default py-6 text-body-s text-text-secondary">
      <Container className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <p>{footer.signature}</p>
        <p>
          <RichText parts={footer.links} place="rodape" linkClassName="underline" />
        </p>
      </Container>
    </footer>
  )
}
