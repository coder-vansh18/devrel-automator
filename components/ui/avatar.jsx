export function Avatar({ children, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-white/10 overflow-hidden ${className}`}
    >
      {children}
    </div>
  )
}

export function AvatarFallback({ children, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center w-full h-full text-sm font-medium text-white ${className}`}
    >
      {children}
    </div>
  )
}