import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/shared/lib/cn'

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn('rounded-2xl border border-border bg-white p-6 shadow-sm', className)} {...props} />
})

Card.displayName = 'Card'
