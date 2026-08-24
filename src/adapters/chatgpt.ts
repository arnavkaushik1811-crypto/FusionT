import { ProviderAdapter } from './types'

export const chatAdapter: ProviderAdapter = {
  async generateText(prompt: string, opts?: any) {
    const key = process.env.OPENAI_API_KEY
    if (!key) throw new Error('OPENAI_API_KEY not configured')
    // Stub implementation: call OpenAI / Chat completions here.
    // Replace with official SDK or REST call.
    return { text: `ChatGPT stub reply to: ${prompt}`, meta: { provider: 'chatgpt-stub' } }
  }
}
