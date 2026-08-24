export type ModelResult = { text?: string; assetUrl?: string; meta?: any }

export interface ProviderAdapter {
  generateText(prompt: string, opts?: any): Promise<ModelResult>
  generateAsset?(prompt: string, opts?: any): Promise<ModelResult>
  executeCode?(code: string, opts?: any): Promise<ModelResult>
}
