import type { NextApiRequest, NextApiResponse } from 'next'
import { chatAdapter } from '../../src/adapters/chatgpt'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { prompt, conversationId } = req.body
  if (!prompt) return res.status(400).json({ error: 'Missing prompt' })
  try {
    const result = await chatAdapter.generateText(prompt, { conversationId })
    return res.status(200).json(result)
  } catch (err: any) {
    console.error('chat error', err)
    return res.status(500).json({ error: 'Chat provider error' })
  }
}
