import { cn } from '@/shared/lib/cn'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  label: ReactNode
}

export function Checkbox({ id, label, className, ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="peer relative inline-flex shrink-0">
        <input
          type="checkbox"
          id={inputId}
          className="peer size-5 appearance-none rounded border border-slate-500 checked:border-blue-700 checked:bg-blue-700 hover:not-disabled:cursor-pointer hover:not-disabled:not-checked:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:bg-slate-100 disabled:opacity-50 disabled:checked:bg-blue-700"
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute inset-0 hidden size-5 text-white peer-checked:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M5 10l3 3 7-7" />
        </svg>
      </span>
      <label htmlFor={inputId} className="cursor-pointer peer-has-disabled:cursor-default">
        {label}
      </label>
    </div>
  )
}
