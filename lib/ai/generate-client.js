/**
 * Browser helper for POST /api/generate.
 * @param {{
 *   repoIntel?: object | null,
 *   changelog?: string,
 *   repoUrl?: string | null,
 *   repoData?: unknown,
 * }} body
 * @param {AbortSignal} [signal]
 * @returns {Promise<Record<string, { platform: string, content: string, score: number }>>}
 */
export async function fetchGeneratedContentPack(body, signal) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    data = null
  }

  if (!res.ok) {
    const msg = (data && typeof data.error === 'string' && data.error) || `Generation failed (${res.status})`
    throw new Error(msg)
  }

  if (!data?.success) {
    const msg = (typeof data?.error === 'string' && data.error) || 'Generation failed'
    throw new Error(msg)
  }

  if (!data.platforms || typeof data.platforms !== 'object') {
    throw new Error('Invalid response from generate API')
  }

  return data.platforms
}
