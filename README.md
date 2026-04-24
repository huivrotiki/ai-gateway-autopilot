# AI Gateway Autopilot

One endpoint. Zero model selection in the UI. Full autopilot via [Vercel AI Gateway](https://vercel.com/docs/ai-gateway).

## How it works

```
Client  →  POST /api/chat { message, mode? }
                ↓
        classifyRequest()  →  Policy (auto/fast/smart/deep)
                ↓
        Vercel AI Gateway  →  sort by ttft/cost/default
                ↓
        Model fallback chain if primary is down
                ↓
        Streaming response
```

## Two automation layers

| Layer | Owner | Mechanism |
|---|---|---|
| Mode selection | `classifier.ts` | message length + keywords |
| Provider selection | AI Gateway | `sort: ttft/cost` or default ranking |
| Model fallback | AI Gateway | `fallbackModels[]` chain |
| Observability | Vercel Dashboard | P75 TTFT, cost, uptime |

## Policies

| Mode | Model | Sort | Use case |
|---|---|---|---|
| `auto` | claude-opus-4 | default | General use |
| `fast` | gpt-4o-mini | ttft | Short messages, translations |
| `smart` | claude-sonnet-4 | ttft | Default, balanced |
| `deep` | claude-opus-4 | cost | Long analysis, research |

## Setup

```bash
npm install
cp .env.local.example .env.local
# Fill in VERCEL_AI_GATEWAY_KEY
npm run dev
```

## Full autopilot (no mode from client)

Remove the mode buttons from the UI entirely — `classifier.ts` will handle everything server-side.

## Observability

Monitor in Vercel Dashboard → AI Gateway → Overview:
- Requests and errors
- P75 TTFT and P75 duration  
- Cost per API key
- Provider distribution
