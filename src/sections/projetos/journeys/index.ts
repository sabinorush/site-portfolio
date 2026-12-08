import type { ProjectSlug } from '@/lib/page-events'
import * as automacao from './automacao'
import * as crm from './crm'
import * as landing from './landing'
import * as loja from './loja'
import * as redesign from './redesign'
import * as whatsapp from './whatsapp'
import { caseTiming, chatTiming, shopTiming, type JourneyScreens, type JourneyTiming } from './types'

// The three phones of each project and the timeline they run on.
export const journeys: Record<ProjectSlug, { screens: JourneyScreens; timing: JourneyTiming }> = {
  loja: { screens: [loja.Produto, loja.Sacola, loja.Pedido], timing: shopTiming },
  landing: { screens: [landing.Busca, landing.Pagina, landing.Orcamento], timing: caseTiming },
  redesign: { screens: [redesign.Antes, redesign.Depois, redesign.Encomenda], timing: caseTiming },
  whatsapp: { screens: [whatsapp.Duvida, whatsapp.Agenda, whatsapp.Recepcao], timing: chatTiming },
  automacao: { screens: [automacao.Pedido, automacao.Planilha, automacao.Aviso], timing: caseTiming },
  crm: { screens: [crm.Formulario, crm.Agente, crm.Funil], timing: caseTiming },
}
