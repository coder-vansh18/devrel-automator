import { cn } from '@/lib/utils'

/**
 * @param {import('react').HTMLAttributes<HTMLDivElement>} props
 */
export function Card({ children, className = '', ...props }) {
  return (
    <div className={cn('rounded-xl border border-white/10 p-4', className)} {...props}>
      {children}
    </div>
  )
}
