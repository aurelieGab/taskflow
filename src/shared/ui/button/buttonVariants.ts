import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lilac-500 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-white hover:not-disabled:bg-ink/90',
        secondary: 'border border-line-strong bg-white text-ink hover:not-disabled:bg-subtle',
        ghost: 'bg-subtle text-ink hover:not-disabled:bg-ink/10',
      },
      size: {
        md: 'h-12 gap-2 px-5 text-[15px]',
        sm: 'h-8 gap-1.5 px-3 text-sm',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
