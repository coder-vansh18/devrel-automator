/**
 * GitHub REST API configuration (server-side only).
 * Set in `.env.local`: GITHUB_TOKEN, optional GITHUB_API_BASE_URL.
 */

export function getGitHubApiBaseUrl() {
  const raw = process.env.GITHUB_API_BASE_URL?.trim()
  if (!raw) return 'https://api.github.com'
  return raw.replace(/\/+$/, '')
}

export function getGitHubToken() {
  return process.env.GITHUB_TOKEN?.trim() || ''
}
