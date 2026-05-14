import { getGitHubApiBaseUrl, getGitHubToken } from '@/lib/github/config'

/**
 * Low-level authenticated request to the GitHub REST API (server-only).
 * @param {string} path - e.g. `/repos/vercel/next.js`
 * @param {RequestInit & { searchParams?: Record<string, string|number|undefined> }} [options]
 * @returns {Promise<Response>}
 */
export async function githubRequest(path, options = {}) {
  const base = getGitHubApiBaseUrl()
  const token = getGitHubToken()
  const url = new URL(`${base}${path.startsWith('/') ? path : `/${path}`}`)

  const { searchParams, ...fetchInit } = options

  if (searchParams) {
    for (const [k, v] of Object.entries(searchParams)) {
      if (v !== undefined && v !== '') url.searchParams.set(k, String(v))
    }
  }

  const headers = new Headers(fetchInit.headers)
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/vnd.github+json')
  }
  headers.set('X-GitHub-Api-Version', '2022-11-28')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  return fetch(url, {
    ...fetchInit,
    headers,
    cache: 'no-store',
  })
}

/**
 * @param {Response} res
 */
export async function readGitHubErrorMessage(res) {
  let body = ''
  try {
    body = await res.text()
  } catch {
    return res.statusText || 'Request failed'
  }
  try {
    const j = JSON.parse(body)
    if (j?.message && typeof j.message === 'string') return j.message
  } catch {
    /* ignore */
  }
  if (body.length > 200) return `${body.slice(0, 200)}…`
  return body || res.statusText || 'Request failed'
}
