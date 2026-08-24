import type { NextApiRequest, NextApiResponse } from 'next'
import { geminiAdapter } from '../../src/adapters/gemini'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { prompt, type } = req.body // type: image|video
  if (!prompt || !type) return res.status(400).json({ error: 'Missing fields' })
  try {
    const result = await geminiAdapter.generateAsset(prompt, { type })
    return res.status(200).json(result)
  } catch (err: any) {
    console.error('gemini error', err)
    return res.status(500).json({ error: 'Gemini provider error' })
  }
}
