/**
 * Produce a short plain-text preview from README (markdown) for UI display.
 * Full AI summarization can replace this later.
 * @param {string} markdown
 * @param {{ maxChars?: number }} [opts]
 */
export function readmeToSummary(markdown, opts = {}) {
  const maxChars = opts.maxChars ?? 720
  if (!markdown || typeof markdown !== 'string') return ''

  const lines = markdown.split(/\r?\n/)
  const out = []
  let chars = 0

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) {
      if (out.length) out.push('')
      continue
    }
    if (/^#{1,6}\s+/.test(trimmed)) continue
    if (/^[-*+]\s+/.test(trimmed) && trimmed.length < 120) {
      out.push(trimmed.replace(/^[-*+]\s+/, '• '))
    } else if (/^\[`?[^\]]+`?\]\([^)]+\)\s*$/.test(trimmed)) {
      continue
    } else {
      out.push(trimmed.replace(/`{1,3}/g, '').replace(/\[(.*?)\]\([^)]*\)/g, '$1'))
    }
    chars = out.join('\n').length
    if (chars >= maxChars) break
  }

  let text = out.join('\n').replace(/\n{3,}/g, '\n\n').trim()
  if (text.length > maxChars) {
    text = `${text.slice(0, maxChars).trim()}…`
  }
  return text
}
