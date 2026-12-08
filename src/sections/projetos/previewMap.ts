import type { ComponentType } from 'react'
import type { ProjectSlug } from '@/lib/page-events'
import {
  AutomacaoPreview,
  CrmPreview,
  LandingPreview,
  LojaPreview,
  RedesignPreview,
  WhatsappPreview,
} from './previewArt'

// The thumbnail of each project. Each one scales to the width its className gives (372 x 232 by default).
export const projectPreviews: Record<ProjectSlug, ComponentType<{ className?: string }>> = {
  loja: LojaPreview,
  landing: LandingPreview,
  redesign: RedesignPreview,
  whatsapp: WhatsappPreview,
  automacao: AutomacaoPreview,
  crm: CrmPreview,
}
