/**
 * AI module surface for apps and future workers.
 * - Browser: import `@/lib/ai/generate-client` for `/api/generate` calls.
 * - Server routes: import `@/lib/ai/generation-service` (Node-only dependency chain).
 */
export { AiConfigurationError, AiGenerationError } from '@/lib/ai/errors'
export { fetchGeneratedContentPack } from '@/lib/ai/generate-client'
