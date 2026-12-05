import { cn } from '@/lib/utils'

// The three sizes the Figma "Avatar" (6:2) is used at: header, about block, LinkedIn badge.
const sizeClasses = {
  32: 'size-8',
  72: 'size-18',
  88: 'size-22',
} as const

export type AvatarSize = keyof typeof sizeClasses

export type AvatarProps = {
  src: string
  alt: string
  size?: AvatarSize
  className?: string
}

export function Avatar({ src, alt, size = 88, className }: AvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      decoding="async"
      className={cn('shrink-0 rounded-full border border-border-strong bg-bg-raised object-cover', sizeClasses[size], className)}
    />
  )
}
