import React, { useState } from 'react'

const ChatWindow: React.FC = () => {
  const [prompt, setPrompt] = useState('')
  const [reply, setReply] = useState('')
  async function send() {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    })
    const data = await res.json()
    setReply(data.text || JSON.stringify(data))
  }
  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="mb-4">
        <textarea className="w-full p-2 border rounded" rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={send}>Send</button>
      </div>
      {reply && (
        <div className="mt-4 p-3 bg-gray-100 rounded whitespace-pre-wrap">{reply}</div>
      )}
    </div>
  )
}

export default ChatWindow
