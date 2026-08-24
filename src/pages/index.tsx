import React from 'react'
import Head from 'next/head'
import ModelSelector from '../components/ModelSelector'
import ChatWindow from '../components/ChatWindow'
import WorkspacePanel from '../components/WorkspacePanel'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>FusionT — Multi-model workspace</title>
      </Head>
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">
        <aside className="col-span-2">
          <ModelSelector />
        </aside>
        <main className="col-span-7">
          <ChatWindow />
        </main>
        <aside className="col-span-3">
          <WorkspacePanel />
        </aside>
      </div>
    </div>
  )
}
