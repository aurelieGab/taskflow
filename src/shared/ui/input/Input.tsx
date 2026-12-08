import { cn } from '@/shared/lib/cn'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

type InputProps = ComponentPropsWithRef<'input'> & {
  label: ReactNode
  helpText?: ReactNode
  errorText?: ReactNode
}

export function Input({
  id,
  label,
  helpText,
  errorText,
  className,
  'aria-describedby': ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId()

  const inputId = id ?? generatedId
  const helpId = `${inputId}-help`
  const errorId = `${inputId}-error`

  const describedBy =
    [ariaDescribedBy, helpText && helpId, errorText && errorId].filter(Boolean).join(' ') ||
    undefined

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        className="rounded-md border border-slate-500 px-4 py-2 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:bg-slate-100 disabled:opacity-50 aria-invalid:border-red-600"
        aria-describedby={describedBy}
        aria-invalid={!!errorText}
        {...props}
      />
      {helpText && (
        <p id={helpId} className="text-sm text-slate-700">
          {helpText}
        </p>
      )}
      {errorText && (
        <p id={errorId} className="text-sm text-red-600">
          {errorText}
        </p>
      )}
    </div>
  )
}
