/**
 * @typedef {{ owner: string, repo: string, fullName: string }} ParsedGitHubRepo
 * @typedef {{ error: string }} ParseGitHubRepoError
 */

const GITHUB_HOST = /^(?:www\.)?github\.com$/i

/**
 * Normalize and validate a GitHub repository reference.
 * @param {string} input
 * @returns {ParsedGitHubRepo | ParseGitHubRepoError}
 */
export function parseGitHubRepoUrl(input) {
  const raw = (input ?? '').trim()
  if (!raw) {
    return { error: 'Enter a GitHub repository URL or owner/repo name.' }
  }

  try {
    if (raw.includes('://')) {
      const u = new URL(raw)
      if (!['http:', 'https:'].includes(u.protocol)) {
        return { error: 'Only http(s) GitHub URLs are supported.' }
      }
      if (!GITHUB_HOST.test(u.hostname)) {
        return { error: 'URL must point to github.com.' }
      }
      const segments = u.pathname.split('/').filter(Boolean)
      const owner = segments[0]
      const repo = stripGitSuffix(segments[1])
      return validateOwnerRepo(owner, repo)
    }

    if (raw.startsWith('git@')) {
      const m = raw.match(/^git@github\.com:([^/]+)\/([^/]+?)(?:\.git)?$/i)
      if (!m) {
        return { error: 'Use a URL like https://github.com/owner/repo or owner/repo.' }
      }
      return validateOwnerRepo(m[1], stripGitSuffix(m[2]))
    }

    const slash = raw.split('/').filter(Boolean)
    if (slash.length === 2) {
      return validateOwnerRepo(slash[0], stripGitSuffix(slash[1]))
    }

    return { error: 'Use https://github.com/owner/repo or owner/repo.' }
  } catch {
    return { error: 'That does not look like a valid GitHub URL.' }
  }
}

function stripGitSuffix(name) {
  if (!name) return ''
  return name.replace(/\.git$/i, '')
}

/**
 * @param {string|undefined} owner
 * @param {string|undefined} repo
 * @returns {ParsedGitHubRepo | ParseGitHubRepoError}
 */
function validateOwnerRepo(owner, repo) {
  if (!owner || !repo) {
    return { error: 'Repository URL must include owner and repo name.' }
  }
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(owner)) {
    return { error: 'Invalid repository owner in URL.' }
  }
  if (!/^[a-zA-Z0-9._-]{1,100}$/.test(repo)) {
    return { error: 'Invalid repository name in URL.' }
  }
  return {
    owner,
    repo,
    fullName: `${owner}/${repo}`,
  }
}
