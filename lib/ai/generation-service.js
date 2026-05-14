import { buildDevRelContentPackMessages } from '@/lib/ai/prompts/devrel-content-pack'
import { parseModelJson } from '@/lib/ai/parser'
import { normalizePlatformPack } from '@/lib/ai/normalize-pack'
import { getDefaultGenerationProvider } from '@/lib/ai/registry'
import { AiConfigurationError, AiGenerationError } from '@/lib/ai/errors'

/**
 * @typedef {{ repoIntel?: object | null, changelog?: string, repoUrl?: string | null, legacyRepoData?: unknown }} GeneratePackInput
 */

/**
 * Run the DevRel multi-platform content pack through the default AI provider.
 * @param {GeneratePackInput} input
 * @param {{ provider?: { generateJsonObject: (arg: { system: string, user: string }) => Promise<string>, isConfigured: () => boolean } }} [options]
 */
export async function generateDevRelContentPack(input, options = {}) {
  const provider = options.provider ?? getDefaultGenerationProvider()
  if (!provider) {
    throw new AiConfigurationError('No AI provider is configured (set OPENAI_API_KEY).')
  }

  const { system, user } = buildDevRelContentPackMessages({
    repoIntel: input.repoIntel ?? null,
    changelog: input.changelog ?? '',
    repoUrl: input.repoUrl ?? undefined,
    legacyRepoData: input.legacyRepoData,
  })

  let raw
  try {
    raw = await provider.generateJsonObject({ system, user })
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Provider request failed'
    throw new AiGenerationError(msg)
  }

  try {
    const parsed = parseModelJson(raw)
    return normalizePlatformPack(parsed)
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to parse model JSON'
    throw new AiGenerationError(msg)
  }
}
