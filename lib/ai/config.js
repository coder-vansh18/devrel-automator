/**
 * AI configuration (server-only). Use in Route Handlers / Server Actions.
 * Set in `.env.local`: OPENAI_API_KEY, optional OPENAI_MODEL.
 */

export function getOpenAiApiKey() {
  return process.env.OPENAI_API_KEY?.trim() || ''
}

export function getOpenAiModel() {
  return process.env.OPENAI_MODEL?.trim() || 'gpt-4.1-mini'
}

export function getOpenAiTemperature() {
  const raw = process.env.OPENAI_TEMPERATURE
  if (raw === undefined || raw === '') return 0.65
  const n = Number(raw)
  return Number.isFinite(n) ? Math.min(2, Math.max(0, n)) : 0.65
}
