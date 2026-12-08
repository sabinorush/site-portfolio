import { contato } from '@/data/contato'
import { trackClick } from '@/lib/analytics'

// Figma "Canais" (95:914): e-mail, LinkedIn and GitHub as full-width rows on the light band.
export function ChannelList() {
  return (
    <ul className="flex flex-col pt-4">
      {contato.channels.map((channel) => {
        const external = channel.href.startsWith('http')
        return (
          <li key={channel.label} className="border-t border-border-on-light">
            <a
              href={channel.href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              {...trackClick(channel.event, 'contato')}
              className="group flex items-center justify-between gap-4 rounded-sm py-4"
            >
              <span className="text-mono-s text-text-on-light-secondary">{channel.label}</span>
              <span className="text-body-m-medium text-text-inverse group-hover:underline">
                {channel.value}
                {external && <span aria-hidden="true"> ↗</span>}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
