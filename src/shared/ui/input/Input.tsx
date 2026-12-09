import { cn } from '@/shared/lib/cn'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

type InputProps = ComponentPropsWithRef<'input'> & {
  label: ReactNode
  helpText?: ReactNode
  errorText?: ReactNode
  hideLabel?: boolean
}

export function Input({
  id,
  label,
  helpText,
  errorText,
  className,
  hideLabel,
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
      <label
        htmlFor={inputId}
        className={cn('text-sm font-semibold text-ink', hideLabel && 'sr-only')}
      >
        {label}
      </label>
      <input
        id={inputId}
        className="h-12 rounded-xl border border-line-strong bg-white px-4 text-[15px] text-ink placeholder:text-ink-muted focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lilac-500 disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-50 aria-invalid:border-danger-700 aria-invalid:focus-visible:outline-danger-700"
        aria-describedby={describedBy}
        aria-invalid={!!errorText}
        {...props}
      />
      {helpText && (
        <p id={helpId} className="text-sm text-ink-soft">
          {helpText}
        </p>
      )}
      {errorText && (
        <p id={errorId} className="text-sm text-danger-700">
          {errorText}
        </p>
      )}
    </div>
  )
}
