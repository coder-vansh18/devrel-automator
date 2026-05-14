import { NextResponse } from 'next/server'
import { parseGitHubRepoUrl } from '@/lib/github/parse-repo-url'
import { fetchRepositoryIntel } from '@/lib/github/repository-service'

export const runtime = 'nodejs'

/**
 * POST /api/github/repo
 * Body: `{ "url": "https://github.com/owner/repo" }`
 * Returns repository intel JSON for the dashboard.
 */
export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const url = typeof body?.url === 'string' ? body.url : ''
  if (!url.trim()) {
    return NextResponse.json({ error: 'Missing "url" field.' }, { status: 400 })
  }
  if (url.length > 2048) {
    return NextResponse.json({ error: 'URL is too long.' }, { status: 400 })
  }

  const parsed = parseGitHubRepoUrl(url)
  if ('error' in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 })
  }

  try {
    const data = await fetchRepositoryIntel(parsed.owner, parsed.repo)
    return NextResponse.json(data)
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unexpected error'
    const lower = message.toLowerCase()
    const status =
      lower.includes('rate limit') || lower.includes('api rate limit')
        ? 429
        : lower.includes('not found') || lower.includes('404')
          ? 404
          : lower.includes('forbidden') || lower.includes('403')
            ? 403
            : 502
    return NextResponse.json({ error: message }, { status })
  }
}
