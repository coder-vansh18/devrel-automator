export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl border border-white/10 p-4 ${className}`}>
      {children}
    </div>
  )
}