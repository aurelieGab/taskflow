import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/cn'

export function ProjectGrid({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3', className)}
      {...props}
    />
  )
}
