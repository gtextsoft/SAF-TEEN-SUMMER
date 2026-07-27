import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge conditional class names, letting later Tailwind utilities win over
 * earlier conflicting ones. `cn('px-2', cond && 'px-4')` -> 'px-4'.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
