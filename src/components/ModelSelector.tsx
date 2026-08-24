import React from 'react'

const ModelSelector: React.FC = () => {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Models</h3>
      <ul className="space-y-2">
        <li className="text-sm">Gemini — Images & video (workspace)</li>
        <li className="text-sm">ChatGPT — Language & chat</li>
        <li className="text-sm">Grok — Execution</li>
      </ul>
    </div>
  )
}

export default ModelSelector
