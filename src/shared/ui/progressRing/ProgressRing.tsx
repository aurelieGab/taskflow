import { cn } from '@/shared/lib/cn'
import { useId } from 'react'

type ProgressRingProps = {
  label: string
  value: number
  size?: number
  className?: string
}

const STROKE = 16

export function ProgressRing({ label, value, size = 132, className }: ProgressRingProps) {
  const percent = Math.round(Math.min(100, Math.max(0, value)))

  const gradientId = useId()

  const radius = (size - STROKE) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - percent / 100)

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-lilac-300)" />
            <stop offset="100%" stopColor="var(--color-lilac-600)" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-lilac-100)"
          strokeWidth={STROKE}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <p className="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold">
        {percent}&nbsp;% <span className="sr-only">{label}</span>
      </p>
    </div>
  )
}
