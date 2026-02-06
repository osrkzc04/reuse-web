import { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string
  alt: string
  size?: 'sm' | 'md' | 'lg'
}

export function Avatar({ src, alt, size = 'md', className, ...props }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
  }

  const initials = alt
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className={cn(
        'rounded-full bg-primary text-white flex items-center justify-center font-semibold overflow-hidden',
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {src ? <img src={src} alt={alt} className="w-full h-full object-cover" /> : <span>{initials}</span>}
    </div>
  )
}
