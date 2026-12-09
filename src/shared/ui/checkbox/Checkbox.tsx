import { cn } from '@/shared/lib/cn'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  label: ReactNode
}

export function Checkbox({ id, label, className, ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="peer relative inline-flex shrink-0">
        <input
          type="checkbox"
          id={inputId}
          className="peer size-6 appearance-none rounded-lg border-2 border-line-strong checked:border-ink checked:bg-ink hover:not-disabled:cursor-pointer hover:not-disabled:not-checked:border-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lilac-500 disabled:bg-subtle disabled:opacity-50 disabled:checked:bg-ink"
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute inset-0 m-auto hidden size-5 text-white peer-checked:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M5 10l3 3 7-7" />
        </svg>
      </span>
      <label htmlFor={inputId} className="cursor-pointer text-ink peer-has-disabled:cursor-default">
        {label}
      </label>
    </div>
  )
}
