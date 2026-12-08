import { site } from './site'

// Copy of the Figma "Footer" (95:956 desktop, 127:2149 mobile).
export const footer = {
  signature: `${site.name} · Sabino Software`,
  separator: ' · ',
  links: [
    { label: 'LinkedIn', href: site.linkedinUrl, event: 'linkedin' },
    { label: 'GitHub', href: site.githubUrl, event: 'github' },
  ],
} as const
