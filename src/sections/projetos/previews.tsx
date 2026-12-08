import type { ProjectSlug } from '@/lib/page-events'
import { cn } from '@/lib/utils'
import { projectPreviews } from './previewMap'

// Figma "Project Preview/*" (100:9 to 100:93 and 113:1499). The drawings live in previewArt.tsx.
export { AutomacaoPreview, CrmPreview, LandingPreview, LojaPreview, RedesignPreview, WhatsappPreview } from './previewArt'

type ProjectPreviewProps = {
  slug: ProjectSlug
  // Fraction of the 372 x 232 Figma size; or size it with className instead.
  scale?: number
  className?: string
}

export function ProjectPreview({ slug, scale, className }: ProjectPreviewProps) {
  const Preview = projectPreviews[slug]
  if (scale === undefined) return <Preview className={className} />
  return (
    <div className={cn('shrink-0', className)} style={{ width: 372 * scale }}>
      <Preview className="w-full" />
    </div>
  )
}
