export function Progress({ value = 0, className = "" }) {
  return (
    <div
      className={`w-full h-2 bg-white/10 rounded-full overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}