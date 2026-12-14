import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/*
 * The shadcn/ui pieces the Next.js app used (Button, Badge, Card), as class
 * strings. Merged at build time with tailwind-merge, exactly as the original
 * `cn()` did, so a page's classes override the base ones; nothing runs in the
 * browser. Translated to Tailwind v4 names: v3 `shadow` is v4 `shadow-sm`, v3
 * `shadow-sm` is v4 `shadow-xs`, `outline-none` is `outline-hidden`.
 */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const buttonBase =
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50'

const buttonVariants = {
  default: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90',
  outline: 'border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
  link: 'text-primary underline-offset-4 hover:underline',
} as const

const buttonSizes = {
  default: 'h-9 px-4 py-2',
  sm: 'h-8 rounded-md px-3 text-xs',
} as const

export function button(
  options: { variant?: keyof typeof buttonVariants; size?: keyof typeof buttonSizes } = {},
  ...extra: ClassValue[]
) {
  return cn(buttonBase, buttonVariants[options.variant ?? 'default'], buttonSizes[options.size ?? 'default'], ...extra)
}

const badgeBase =
  'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2'

const badgeVariants = {
  default: 'border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary/80',
  outline: 'text-foreground',
} as const

export function badge(options: { variant?: keyof typeof badgeVariants } = {}, ...extra: ClassValue[]) {
  return cn(badgeBase, badgeVariants[options.variant ?? 'default'], ...extra)
}

export const card = {
  root: 'rounded-xl border bg-card text-card-foreground shadow-sm',
  header: 'flex flex-col space-y-1.5 p-6',
  content: 'p-6 pt-0',
}

/** The outlined "pill" badges on the home page: free, s1 is over, beginner... */
export const pill = {
  green: badge({ variant: 'outline' }, 'border-dashed rounded-full border-green-500 bg-green-500/20 text-green-500'),
  yellow: badge({ variant: 'outline' }, 'border-dashed rounded-full border-yellow-500 bg-yellow-500/20 text-yellow-500'),
  red: badge({ variant: 'outline' }, 'border-dashed rounded-full border-red-500 bg-red-500/20 text-red-500'),
}
