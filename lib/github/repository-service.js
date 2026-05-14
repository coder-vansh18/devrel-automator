import { githubRequest, readGitHubErrorMessage } from '@/lib/github/github-client'
import { readmeToSummary } from '@/lib/github/readme-summary'

/**
 * @param {string} owner
 * @param {string} repo
 */
export async function fetchRepositoryMetadata(owner, repo) {
  const res = await githubRequest(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`)
  if (!res.ok) {
    const msg = await readGitHubErrorMessage(res)
    throw new Error(msg || `Failed to load repository (${res.status})`)
  }
  const d = await res.json()
  return {
    name: d.name ?? repo,
    fullName: d.full_name ?? `${owner}/${repo}`,
    description: d.description ?? null,
    htmlUrl: d.html_url ?? `https://github.com/${owner}/${repo}`,
    defaultBranch: d.default_branch ?? 'main',
    stars: d.stargazers_count ?? 0,
    forks: d.forks_count ?? 0,
    openIssues: d.open_issues_count ?? 0,
    language: d.language ?? null,
    topics: Array.isArray(d.topics) ? d.topics : [],
    pushedAt: d.pushed_at ?? null,
    license: d.license?.spdx_id ?? d.license?.name ?? null,
    watchers: d.watchers_count ?? 0,
    archived: Boolean(d.archived),
    visibility: d.visibility ?? 'public',
  }
}

/**
 * @param {string} owner
 * @param {string} repo
 * @param {{ perPage?: number }} [opts]
 */
export async function fetchLatestCommits(owner, repo, opts = {}) {
  const perPage = opts.perPage ?? 10
  const res = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits`,
    { searchParams: { per_page: perPage } }
  )
  if (!res.ok) {
    const msg = await readGitHubErrorMessage(res)
    throw new Error(msg || `Failed to load commits (${res.status})`)
  }
  /** @type {unknown[]} */
  const list = await res.json()
  return list.map((c) => {
    const commit = /** @type {{ sha?: string, commit?: { message?: string, author?: { name?: string, date?: string } }, author?: { login?: string, html_url?: string } | null, html_url?: string }} */ (c)
    const sha = commit.sha ?? ''
    const message = commit.commit?.message?.split('\n')[0] ?? ''
    const authorName = commit.commit?.author?.name ?? commit.author?.login ?? 'unknown'
    const date = commit.commit?.author?.date ?? null
    const authorUrl = commit.author?.html_url ?? null
    const url = commit.html_url ?? (sha ? `https://github.com/${owner}/${repo}/commit/${sha}` : null)
    return {
      sha: sha.slice(0, 7),
      fullSha: sha,
      message,
      authorName,
      authorUrl,
      date,
      url,
    }
  })
}

/**
 * @param {string} owner
 * @param {string} repo
 * @param {{ perPage?: number }} [opts]
 */
export async function fetchLatestReleases(owner, repo, opts = {}) {
  const perPage = opts.perPage ?? 10
  const res = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases`,
    { searchParams: { per_page: perPage } }
  )
  if (!res.ok) {
    const msg = await readGitHubErrorMessage(res)
    throw new Error(msg || `Failed to load releases (${res.status})`)
  }
  /** @type {unknown[]} */
  const list = await res.json()
  return list.map((r) => {
    const rel = /** @type {{ id?: number, name?: string|null, tag_name?: string|null, prerelease?: boolean, published_at?: string|null, body?: string|null, html_url?: string }} */ (r)
    const body = rel.body?.trim() ?? ''
    const bodyPreview = body ? (body.length > 220 ? `${body.slice(0, 220)}…` : body) : ''
    return {
      id: rel.id ?? 0,
      name: rel.name || rel.tag_name || 'Release',
      tagName: rel.tag_name ?? '',
      prerelease: Boolean(rel.prerelease),
      publishedAt: rel.published_at ?? null,
      bodyPreview,
      url: rel.html_url ?? null,
    }
  })
}

/**
 * @param {string} owner
 * @param {string} repo
 */
export async function fetchReadmeSummary(owner, repo) {
  const res = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`
  )

  if (res.status === 404) {
    return { filename: null, summary: '', missing: true }
  }

  if (!res.ok) {
    return { filename: null, summary: '', missing: true }
  }

  const data = await res.json()
  const b64 = typeof data.content === 'string' ? data.content.replace(/\s/g, '') : ''
  const raw =
    b64 && data.encoding === 'base64' ? Buffer.from(b64, 'base64').toString('utf8') : ''

  return {
    filename: data.name ?? 'README.md',
    summary: readmeToSummary(raw),
    missing: !raw,
  }
}

/**
 * Aggregate repository intel for the dashboard / future AI workflows.
 * @param {string} owner
 * @param {string} repo
 */
export async function fetchRepositoryIntel(owner, repo) {
  const [metadata, commits, releases, readme] = await Promise.all([
    fetchRepositoryMetadata(owner, repo),
    fetchLatestCommits(owner, repo, { perPage: 10 }),
    fetchLatestReleases(owner, repo, { perPage: 10 }),
    fetchReadmeSummary(owner, repo),
  ])

  return {
    owner,
    repo,
    fullName: metadata.fullName,
    metadata,
    commits,
    releases,
    readme,
  }
}
