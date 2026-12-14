import { cva, type VariantProps } from 'class-variance-authority'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

export const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs))

const buttonVariants = cva('button inline-flex items-center justify-center gap-2 whitespace-nowrap', {
  variants: {
    variant: { primary: 'button-primary', secondary: 'button-secondary', ghost: 'button-ghost' },
  },
  defaultVariants: { variant: 'primary' },
})

type Style = VariantProps<typeof buttonVariants>

export function Button({ className, variant, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & Style) {
  return <button type={type} className={cn(buttonVariants({ variant }), className)} {...props} />
}

export function ButtonLink({ className, variant, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & Style) {
  return <a className={cn(buttonVariants({ variant }), className)} {...props} />
}
