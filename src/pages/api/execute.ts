import type { NextApiRequest, NextApiResponse } from 'next'
import { grokAdapter } from '../../src/adapters/grok'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { code, language } = req.body
  if (!code) return res.status(400).json({ error: 'Missing code' })
  try {
    // WARNING: this is a stub. Replace with secure sandbox/external execution service.
    const result = await grokAdapter.executeCode(code, { language })
    return res.status(200).json(result)
  } catch (err: any) {
    console.error('grok error', err)
    return res.status(500).json({ error: 'Execution provider error' })
  }
}
