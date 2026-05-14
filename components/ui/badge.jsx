import { cn } from '@/lib/utils'

/**
 * @param {import('react').HTMLAttributes<HTMLSpanElement> & { variant?: 'outline' }} props
 */
export function Badge({ children, className = '', variant, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white',
        variant === 'outline' && 'bg-transparent',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
