import { createOpenAiProvider } from '@/lib/ai/providers/openai'

/**
 * Ordered list of generation providers. Add Gemini / Anthropic entries here later.
 * For streaming, prefer a dedicated route + `ReadableStream` and keep this path for batch packs.
 * First configured provider wins for default generation.
 */
export function listGenerationProviders() {
  return [createOpenAiProvider()]
}

/**
 * @returns {ReturnType<typeof createOpenAiProvider> | null}
 */
export function getDefaultGenerationProvider() {
  for (const p of listGenerationProviders()) {
    if (p.isConfigured()) return p
  }
  return null
}
