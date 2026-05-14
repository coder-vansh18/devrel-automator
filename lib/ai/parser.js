/**
 * Extract and parse JSON from model output (raw JSON or fenced code block).
 * @param {string} raw
 * @returns {unknown}
 */
export function parseModelJson(raw) {
  if (!raw || typeof raw !== 'string') {
    throw new Error('Empty model response')
  }
  const trimmed = raw.trim()
  const fence = trimmed.match(/^```(?:json)?\s*([\s\S]*?)```$/im)
  const candidate = fence ? fence[1].trim() : trimmed
  return JSON.parse(candidate)
}

/**
 * @param {unknown} value
 * @returns {string}
 */
export function coerceText(value) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  return ''
}

/**
 * @param {unknown} value
 * @returns {number}
 */
export function coerceScore(value) {
  const n = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(n)) return 0
  return Math.min(100, Math.max(0, Math.round(n)))
}
