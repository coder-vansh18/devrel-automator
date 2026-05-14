/**
 * System + user messages for multi-platform DevRel content generation.
 * @param {{
 *   repoIntel?: object | null,
 *   changelog?: string,
 *   repoUrl?: string | null,
 *   legacyRepoData?: unknown,
 * }} input
 */
export function buildDevRelContentPackMessages(input) {
  const { repoIntel, changelog, repoUrl, legacyRepoData } = input

  const system = `You are a senior DevRel engineer and technical writer.
You produce accurate, audience-appropriate developer content from repository context.
You MUST respond with a single valid JSON object only (no markdown outside JSON, no commentary).
Use UTF-8 text. Preserve technical accuracy; do not invent releases or features not supported by the context.

The JSON MUST have exactly these keys: "twitter", "linkedin", "devto", "reddit", "substack".
Each value MUST be an object: { "content": string, "score": number } where score is an integer 0–100 estimating engagement fit for that platform.
- twitter: a numbered X/Twitter-style thread (use lines like "1/ …", "2/ …"). Max ~25 short tweets worth of lines but keep it one string with newlines.
- linkedin: a professional LinkedIn post with short paragraphs; optional bullets using "→ ".
- devto: a Dev.to-ready article in Markdown (title as first line using "# ").
- reddit: a Reddit post in markdown; conversational but substantive; include a title line starting with "**" if appropriate.
- substack: a newsletter-style piece in Markdown (greeting + sections); suitable for email.

If context is thin, still produce plausible generic DevRel content clearly framed as based on available information.`

  const blocks = []
  if (repoUrl) blocks.push(`Repository URL: ${repoUrl}`)
  if (changelog?.trim()) {
    blocks.push(`--- Changelog / notes from user ---\n${changelog.trim()}`)
  }
  if (repoIntel && typeof repoIntel === 'object') {
    blocks.push(`--- Structured repository intel (from GitHub) ---\n${JSON.stringify(repoIntel, null, 2)}`)
  }
  if (legacyRepoData !== undefined && legacyRepoData !== null) {
    blocks.push(`--- Legacy repository payload ---\n${typeof legacyRepoData === 'string' ? legacyRepoData : JSON.stringify(legacyRepoData, null, 2)}`)
  }

  const user = `${blocks.join('\n\n')}

Generate the five platform objects described in the system message.
Return JSON only.`

  return { system, user }
}
