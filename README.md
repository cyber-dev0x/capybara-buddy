# Claude Buddy Alex

Claude Buddy Alex is a full repository scaffold for an AI assistant agent inspired by a Claude-style persona. It includes:

- a typed `Agent` core for prompt orchestration
- a web UI built with React and Vite
- an Express-backed API layer for Claude/OpenAI compatibility
- CI checks and local development scripts

## Features

- assistant persona: **Alex — calm, friendly, and helpful**
- agent-style request flow with context and system message templates
- fallback behavior for offline development
- developer-first repository layout

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your Claude or OpenAI credentials:
   ```env
   OPENAI_API_KEY=sk-...
   CLAUDE_API_KEY=...
   ```

3. Run locally:
   ```bash
   npm run dev
   ```

4. Open the web UI at `http://localhost:4173`.

## Repository structure

- `src/agent.ts` — agent persona and prompt orchestration
- `src/server.ts` — API that forwards queries to Claude/OpenAI
- `src/App.tsx` — chat UI
- `.github/workflows/nodejs.yml` — CI for install and typecheck
