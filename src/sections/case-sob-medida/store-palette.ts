import type { CSSProperties } from 'react'
import type { StoreProductId } from '@/data/case-sob-medida'

/*
  The store screens imitate a client's light-themed shop (Figma 9:238 and 14:240), so they use that shop's
  colors, not the site tokens. They live only here, as CSS variables set on the mock root and read with
  classes like bg-(--store-bg).
*/
export const storePalette = {
  '--store-bg': '#faf8f5',
  '--store-paper': '#ffffff',
  '--store-ink': '#1a1a1a',
  '--store-muted': '#666666',
  '--store-muted-strong': '#555555',
  '--store-line': '#dddddd',
  '--store-positive': '#1f7a3f',
  '--store-sale': '#c2410c',
  '--store-tenis': '#e8d9c4',
  '--store-mochila': '#cfe0e8',
  '--store-camiseta': '#f1e3e3',
  '--store-bone': '#e4e8d6',
} as CSSProperties

export const productBackground: Record<StoreProductId, string> = {
  tenis: 'bg-(--store-tenis)',
  mochila: 'bg-(--store-mochila)',
  camiseta: 'bg-(--store-camiseta)',
  bone: 'bg-(--store-bone)',
}
