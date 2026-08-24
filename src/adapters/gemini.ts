import { ProviderAdapter } from './types'

export const geminiAdapter: ProviderAdapter = {
  async generateAsset(prompt: string, opts?: any) {
    const key = process.env.GEMINI_API_KEY
    if (!key) throw new Error('GEMINI_API_KEY not configured')
    // Stub: replace with Google Vertex AI / Gemini client calls for image/video generation.
    return { assetUrl: null, meta: { provider: 'gemini-stub', prompt, opts } }
  }
}
