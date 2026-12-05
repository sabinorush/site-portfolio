// Dev-only page (/preview.html, not part of the build) to compare components with the Figma "Componentes" page.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import { BaseGallery } from './base'
import { ConversaGallery } from './conversa'
import { DiagramasGallery } from './diagramas'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="mx-auto flex max-w-[1180px] flex-col gap-16 p-8">
      <BaseGallery />
      <ConversaGallery />
      <DiagramasGallery />
    </main>
  </StrictMode>,
)
