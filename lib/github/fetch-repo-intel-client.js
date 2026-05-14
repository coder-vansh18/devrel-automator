/**
 * Client-side call to ingest a GitHub repository (proxied via `/api/github/repo`).
 * @param {string} repoUrl
 * @param {AbortSignal} [signal]
 */
export async function fetchRepoIntelFromApi(repoUrl, signal) {
  const res = await fetch('/api/github/repo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: repoUrl }),
    signal,
  })

  let payload = null
  try {
    payload = await res.json()
  } catch {
    payload = null
  }

  if (!res.ok) {
    const msg =
      payload && typeof payload.error === 'string'
        ? payload.error
        : `GitHub request failed (${res.status})`
    throw new Error(msg)
  }

  return payload
}
