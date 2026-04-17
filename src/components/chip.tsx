import { cva, type VariantProps } from 'class-variance-authority'
import React from 'react'

import { clsx } from '@/utils/clsx'

const chipVariants = cva(
  [
    'h-[40px] inline-flex justify-center items-center rounded-full px-5 py-2',
    'border-2 border-solid transition-all duration-200 ease-out',
    'active:scale-95 whitespace-nowrap flex-nowrap',
    'text-[14px] font-medium',
  ],
  {
    variants: {
      variant: {
        outline: 'bg-transparent border-border text-text-secondary hover:border-primary/30',
        filled: 'bg-surface border-border text-text-secondary shadow-sm',
        primary: 'bg-gradient-to-r from-primary to-primary-light border-transparent text-white shadow-fab',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  },
)

export interface ChipProps extends React.HTMLAttributes<HTMLButtonElement>, VariantProps<typeof chipVariants> {}

export function Chip({ className, variant, ...props }: ChipProps) {
  return <button className={clsx(chipVariants({ variant }), className)} {...props} />
}