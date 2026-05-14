import OpenAI from 'openai'
import { getOpenAiApiKey, getOpenAiModel, getOpenAiTemperature } from '@/lib/ai/config'

/**
 * OpenAI chat provider with JSON-object responses.
 * Swap/extend with Gemini/Anthropic implementations using the same surface shape.
 */
export function createOpenAiProvider(overrides = {}) {
  const apiKey = overrides.apiKey ?? getOpenAiApiKey()
  const model = overrides.model ?? getOpenAiModel()
  const temperature = overrides.temperature ?? getOpenAiTemperature()

  /** @type {OpenAI | null} */
  let client = null

  function getClient() {
    if (!apiKey) return null
    if (!client) client = new OpenAI({ apiKey })
    return client
  }

  return {
    id: 'openai',
    label: 'OpenAI',
    isConfigured() {
      return Boolean(apiKey)
    },
    /**
     * @param {{ system: string, user: string }} input
     * @returns {Promise<string>} raw JSON string from the model
     */
    async generateJsonObject(input) {
      const c = getClient()
      if (!c) {
        throw new Error('OpenAI API key is not configured')
      }
      const response = await c.chat.completions.create({
        model,
        temperature,
        messages: [
          { role: 'system', content: input.system },
          { role: 'user', content: input.user },
        ],
        response_format: { type: 'json_object' },
      })
      const text = response.choices?.[0]?.message?.content
      if (!text || typeof text !== 'string') {
        throw new Error('Empty completion from OpenAI')
      }
      return text
    },
  }
}
