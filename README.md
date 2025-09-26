Social Support Application (React + Vite + Tailwind)

A 3-step application wizard with i18n (EN/AR + RTL), autosave to LocalStorage, and an optional “Write Assist” feature that calls an API endpoint (/api/ai-suggest). The API can proxy to OpenAI.

## Prerequisites
Node.js 18 or 20
npm 9+

## Install
npm i

## Run development
npm run dev

## Run in production mode
npm run build

## Server details
Vite dev server: http://localhost:5173
API server (Express): http://localhost:8787


## OpenAPI Key Configuration

Create API key from your openAI profile(https://platform.openai.com).
Create .env in root and add the API key there.

## Express server
Express server that calls OpenAI’s API server-side using OPENAI_API_KEY, and returs suggestions based on the prompt.

## API Call
FE component calls express API with prompt selected/added by user -> express server calls OpenAI and returns suggestions, included fallback if nothig returns. We need to have a valid API_KEY with enough credit inorder to receive suggestion from OpenAI.




