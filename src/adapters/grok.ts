import { ProviderAdapter } from './types'

export const grokAdapter: ProviderAdapter = {
  async executeCode(code: string, opts?: any) {
    const key = process.env.GROK_API_KEY
    if (!key) {
      // allow local dev without key but warn
      console.warn('GROK_API_KEY not configured — running local stub')
    }
    // VERY IMPORTANT: this is a stub that DOES NOT execute user code.
    // Replace with a secure sandboxed execution service before using in production.
    return { text: `Execution stub output for code:\n${code}`, meta: { provider: 'grok-stub' } }
  }
}
