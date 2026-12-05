// Umami click events: the tracker in index.html counts clicks on elements that carry these attributes.
// `place` is the part of the page the click came from, so the same event can be compared across sections.
export type ClickEvent = 'contato' | 'curriculo' | 'linkedin' | 'github' | 'email' | 'copiar-email'

export function trackClick(event: ClickEvent, place: string) {
  return { 'data-umami-event': event, 'data-umami-event-local': place }
}
