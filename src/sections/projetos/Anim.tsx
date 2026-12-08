import type { CSSProperties, ReactNode } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'
import { useColorTrack, useTrack, type ColorTrack, type Track } from './timeline'

const tags = { div: motion.div, span: motion.span, p: motion.p }

type AnimProps = {
  as?: keyof typeof tags
  className?: string
  style?: CSSProperties
  children?: ReactNode
  'aria-hidden'?: boolean
  opacity?: Track
  x?: Track
  y?: Track
  scale?: Track
  // Left-to-right wipe: 0 hides the element, 1 shows all of it. Stands in for Figma's path drawing.
  reveal?: Track
  color?: ColorTrack
  background?: ColorTrack
  border?: ColorTrack
}

// An element animated by the journey clock. Only the properties given a track are set.
export function Anim({ as = 'div', className, style, children, opacity, x, y, scale, reveal, color, background, border, ...rest }: AnimProps) {
  const values = {
    opacity: useTrack(opacity, 1),
    x: useTrack(x),
    y: useTrack(y),
    scale: useTrack(scale, 1),
    reveal: useTrack(reveal, 1),
    color: useColorTrack(color),
    backgroundColor: useColorTrack(background),
    borderColor: useColorTrack(border),
  }
  const clipPath = useTransform(values.reveal, (r) => `inset(-50% ${Math.round((1 - r) * 1000) / 10}% -50% 0)`)
  const animated: Record<string, MotionValue<number> | MotionValue<string>> = {}
  if (opacity) animated.opacity = values.opacity
  if (x) animated.x = values.x
  if (y) animated.y = values.y
  if (scale) animated.scale = values.scale
  if (reveal) animated.clipPath = clipPath
  if (color) animated.color = values.color
  if (background) animated.backgroundColor = values.backgroundColor
  if (border) animated.borderColor = values.borderColor

  const Tag = tags[as]
  return (
    <Tag className={className} style={{ ...style, ...animated }} {...rest}>
      {children}
    </Tag>
  )
}
