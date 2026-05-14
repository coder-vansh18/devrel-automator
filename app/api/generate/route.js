import { NextResponse } from 'next/server'
import { getOpenAiApiKey, getOpenAiModel } from '@/lib/ai/config'
import { generateDevRelContentPack } from '@/lib/ai/generation-service'
import { AiConfigurationError, AiGenerationError } from '@/lib/ai/errors'

export const runtime = 'nodejs'

export async function GET() {
  const openaiConfigured = Boolean(getOpenAiApiKey())
  return Response.json({
    message: 'Generate API is working',
    openaiConfigured,
    configured: openaiConfigured,
  })
}

export async function POST(req) {
  try {
    let body
    try {
      body = await req.json()
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON body.' }, { status: 400 })
    }

    const { repoIntel, changelog, repoUrl, repoData } = body ?? {}

    const hasIntel = repoIntel && typeof repoIntel === 'object'
    const hasLog = typeof changelog === 'string' && changelog.trim().length > 0
    const hasLegacy = repoData !== undefined && repoData !== null

    if (!hasIntel && !hasLog && !hasLegacy) {
      return NextResponse.json(
        {
          success: false,
          error: 'Provide repository intel (repoIntel), a changelog string, or legacy repoData.',
        },
        { status: 400 }
      )
    }

    const platforms = await generateDevRelContentPack({
      repoIntel: hasIntel ? repoIntel : null,
      changelog: hasLog ? String(changelog).trim() : '',
      repoUrl: typeof repoUrl === 'string' && repoUrl.trim() ? repoUrl.trim() : undefined,
      legacyRepoData: hasLegacy ? repoData : undefined,
    })

    return NextResponse.json({
      success: true,
      platforms,
      provider: 'openai',
      model: getOpenAiModel(),
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    if (error instanceof AiConfigurationError) {
      return NextResponse.json({ success: false, error: message }, { status: 503 })
    }
    if (error instanceof AiGenerationError) {
      return NextResponse.json({ success: false, error: message }, { status: 502 })
    }
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
