export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`w-full rounded-lg border border-white/10 bg-white/5 p-3 text-white outline-none ${className}`}
      {...props}
    />
  )
}