import { coerceScore, coerceText } from '@/lib/ai/parser'

const PLATFORM_DEFAULTS = {
  twitter: { platform: 'X / Twitter Thread' },
  linkedin: { platform: 'LinkedIn Post' },
  devto: { platform: 'Dev.to Article' },
  reddit: { platform: 'Reddit Post' },
  substack: { platform: 'Substack Newsletter' },
}

/**
 * Normalize parsed JSON into the dashboard content shape (matches mock-data fields).
 * @param {unknown} parsed
 */
export function normalizePlatformPack(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Model returned non-object JSON')
  }

  /** @type {Record<string, { platform: string, content: string, score: number }>} */
  const out = {}

  for (const key of Object.keys(PLATFORM_DEFAULTS)) {
    const def = PLATFORM_DEFAULTS[key]
    const raw = /** @type {Record<string, unknown>} */ (parsed)[key]
    let content = ''
    let score = 88
    let platform = def.platform

    if (raw && typeof raw === 'object') {
      const o = /** @type {Record<string, unknown>} */ (raw)
      content = coerceText(o.content)
      score = coerceScore(o.score)
      const p = coerceText(o.platform)
      if (p) platform = p
    } else if (typeof raw === 'string') {
      content = raw
    }

    if (!content.trim()) {
      content = `_(No content generated for ${key}. Try again or add more context.)_`
      score = 0
    }

    out[key] = { platform, content: content.trim(), score }
  }

  return out
}
