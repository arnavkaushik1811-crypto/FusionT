# FusionT

Scaffold for multi-model integration: Gemini (images/videos), ChatGPT (language), and Grok (execution).

This branch contains a minimal Next.js + TypeScript scaffold with adapter stubs and API routes to route requests to model providers. It is intended as a starting point — you must wire real API keys and replace stubs with real provider client calls.

Quick start

1. Install dependencies:

   npm install

2. Copy the env example and set values:

   cp .env.example .env.local

3. Run (development):

   npm run dev

Files added in this branch

- package.json, tsconfig.json
- next.config.js
- .env.example
- src/pages/index.tsx (frontend)
- src/pages/api/chat.ts, api/generate.ts, api/execute.ts (backend routes)
- src/adapters/* (adapter interface and stubs)
- prisma/schema.prisma (placeholder)

Security notes

- Never expose provider API keys to the browser. Store them in the server environment variables.
- Do not run untrusted code on the host. Replace the execution stub with a secure sandbox or remote execution API before enabling execution for untrusted users.

