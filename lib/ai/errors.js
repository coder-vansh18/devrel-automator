export class AiConfigurationError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message)
    this.name = 'AiConfigurationError'
  }
}

export class AiGenerationError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message)
    this.name = 'AiGenerationError'
  }
}
