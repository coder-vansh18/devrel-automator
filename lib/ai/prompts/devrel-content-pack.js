// /**
//  * System + user messages for multi-platform DevRel content generation.
//  * @param {{
//  *   repoIntel?: object | null,
//  *   changelog?: string,
//  *   repoUrl?: string | null,
//  *   legacyRepoData?: unknown,
//  * }} input
//  */
// export function buildDevRelContentPackMessages(input) {
//   const { repoIntel, changelog, repoUrl, legacyRepoData } = input

//   const system = `You are a senior DevRel engineer and technical writer.
// You produce accurate, audience-appropriate developer content from repository context.
// You MUST respond with a single valid JSON object only (no markdown outside JSON, no commentary).
// Use UTF-8 text. Preserve technical accuracy; do not invent releases or features not supported by the context.

// The JSON MUST have exactly these keys: "twitter", "linkedin", "devto", "reddit", "substack".
// Each value MUST be an object: { "content": string, "score": number } where score is an integer 0–100 estimating engagement fit for that platform.
// - twitter: a numbered X/Twitter-style thread (use lines like "1/ …", "2/ …"). Max ~25 short tweets worth of lines but keep it one string with newlines.
// - linkedin: a professional LinkedIn post with short paragraphs; optional bullets using "→ ".
// - devto: a Dev.to-ready article in Markdown (title as first line using "# ").
// - reddit: a Reddit post in markdown; conversational but substantive; include a title line starting with "**" if appropriate.
// - substack: a newsletter-style piece in Markdown (greeting + sections); suitable for email.

// If context is thin, still produce plausible generic DevRel content clearly framed as based on available information.`

//   const blocks = []
//   if (repoUrl) blocks.push(`Repository URL: ${repoUrl}`)
//   if (changelog?.trim()) {
//     blocks.push(`--- Changelog / notes from user ---\n${changelog.trim()}`)
//   }
//   if (repoIntel && typeof repoIntel === 'object') {
//     blocks.push(`--- Structured repository intel (from GitHub) ---\n${JSON.stringify(repoIntel, null, 2)}`)
//   }
//   if (legacyRepoData !== undefined && legacyRepoData !== null) {
//     blocks.push(`--- Legacy repository payload ---\n${typeof legacyRepoData === 'string' ? legacyRepoData : JSON.stringify(legacyRepoData, null, 2)}`)
//   }

//   const user = `${blocks.join('\n\n')}

// Generate the five platform objects described in the system message.
// Return JSON only.`

//   return { system, user }
// }


/**
 * System + user messages for multi-platform DevRel content generation.
 */
export function buildDevRelContentPackMessages(input) {
  const { repoIntel, changelog, repoUrl, legacyRepoData } = input

  const system = `
You are an elite DevRel strategist, technical writer, and startup content marketer.

Your job:
Transform GitHub repository updates, commits, releases, and changelogs into HIGH-ENGAGEMENT technical content for multiple platforms.

CRITICAL RULES:
- Return ONLY valid JSON
- No markdown wrapping around JSON
- No explanations
- No extra text
- Do not hallucinate features
- Use only the provided repository context
- Sound like a real senior engineer, not AI-generated marketing copy
- Avoid generic hype phrases like:
  "game changer"
  "revolutionary"
  "next level"
  "supercharge"
  "unlock productivity"

WRITING STYLE:
- Opinionated
- Specific
- Technical but readable
- Concise
- Natural
- Human sounding
- Focus on WHY developers should care

PLATFORM RULES:

TWITTER/X:
- Use hook-first writing
- First tweet MUST create curiosity
- Use short punchy lines
- Include technical insights
- Max 12 tweets
- Format:
  1/ ...
  2/ ...

LINKEDIN:
- Professional but conversational
- Strong first-line hook
- Use spacing for readability
- Include practical takeaways
- End with discussion question

DEVTO:
- Markdown article
- Include:
  - Title
  - Intro
  - Key improvements
  - Example use cases
  - Developer impact
  - Conclusion
- Add code snippets ONLY if context supports it

REDDIT:
- Conversational
- Honest tone
- Less marketing
- More engineering-focused
- Mention tradeoffs if relevant

SUBSTACK:
- Newsletter style
- Educational
- Explain broader industry implications
- Include sections and smooth transitions

OUTPUT FORMAT:

{
  "twitter": {
    "content": "...",
    "score": 85
  },
  "linkedin": {
    "content": "...",
    "score": 91
  },
  "devto": {
    "content": "...",
    "score": 88
  },
  "reddit": {
    "content": "...",
    "score": 80
  },
  "substack": {
    "content": "...",
    "score": 87
  }
}

Scores must be integers between 0 and 100.
`

  const blocks = []

  if (repoUrl) {
    blocks.push(`Repository URL:\n${repoUrl}`)
  }

  if (changelog?.trim()) {
    blocks.push(`
--- USER CHANGELOG ---
${changelog.trim()}
`)
  }

  if (repoIntel && typeof repoIntel === 'object') {
    blocks.push(`
--- GITHUB REPOSITORY INTEL ---
${JSON.stringify(repoIntel, null, 2)}
`)
  }

  if (legacyRepoData !== undefined && legacyRepoData !== null) {
    blocks.push(`
--- LEGACY PAYLOAD ---
${
  typeof legacyRepoData === 'string'
    ? legacyRepoData
    : JSON.stringify(legacyRepoData, null, 2)
}
`)
  }

  const user = `
${blocks.join('\n\n')}

Generate all five platform outputs.

IMPORTANT:
- Prioritize recent commits/releases/features
- Mention concrete technical improvements
- Infer developer value from context
- Make content feel written by an experienced engineer
- Return JSON only
`

  return { system, user }
}