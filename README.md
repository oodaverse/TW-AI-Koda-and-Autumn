# Twinny — Dual AI Agent Chatbot

A modern chatbot application featuring two AI agents:
- **Koda** ⚡ — Powered by xAI's Grok 4.1 Fast (professional, coding-focused)
- **Autumn** 🌸 — Powered by Meta Llama 3.3 70B via OpenRouter (creative, emotionally intelligent)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Configure API Keys

**IMPORTANT:** You must add your own API keys to use this application.

Edit `.env.local` and replace the placeholder values:

```env
# Get xAI API key from: https://console.x.ai
XAI_API_KEY=your-actual-xai-api-key-here

# Get OpenRouter API key from: https://openrouter.ai/keys
OPENROUTER_API_KEY=your-actual-openrouter-api-key-here
```

#### Where to Get API Keys:

1. **xAI (for Koda/Grok):**
   - Visit https://console.x.ai
   - Sign up/login
   - Generate an API key
   - The key starts with `xai-`

2. **OpenRouter (for Autumn/Llama):**
   - Visit https://openrouter.ai/keys
   - Sign up/login
   - Generate an API key
   - The key starts with `sk-or-v1-`

### 3. Build and Start

```bash
# Build the production version
npm run build

# Start the server
npm start
```

The app will be available at http://localhost:3000

### 4. Login

- Enter any username (no password required for this demo)
- Click "Enter Twinny"

## Features

- **Dual Agents:** Switch between Koda and Autumn anytime
- **Per-Agent Theming:** Each agent has its own color scheme
- **Tool Modes:** Research, Coding, Creative, Tasks, Compare, Calendar
- **Persistent Memory:** Conversations are stored per-user per-agent
- **Streaming Responses:** Real-time AI responses with smooth streaming
- **Responsive UI:** Built with Chakra UI and Framer Motion

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI:** Chakra UI + Framer Motion
- **AI SDKs:** OpenAI SDK (compatible with xAI and OpenRouter)
- **Auth:** NextAuth.js
- **Language:** TypeScript

## Troubleshooting

### "Invalid API key" Error

This means your API keys in `.env.local` are not set correctly:
1. Make sure you've replaced `your-xai-api-key-here` and `your-openrouter-api-key-here`
2. Restart the server after editing `.env.local`
3. Verify your keys are valid by testing them on the provider websites

### Dev Server Won't Start

Use production build instead:
```bash
npm run build && npm start
```

## File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Main AI API endpoint
│   │   ├── conversations/route.ts # History management
│   │   └── auth/[...nextauth]/    # Authentication
│   ├── login/page.tsx              # Login page
│   └── page.tsx                    # Main chat interface
├── components/
│   ├── LeftPanel.tsx               # Agent selector + history
│   ├── ChatPanel.tsx               # Main chat area
│   ├── RightToolbar.tsx            # Tool mode selector
│   └── MessageBubble.tsx           # Chat messages
└── lib/
    ├── agents.ts                   # Agent configs
    ├── themes.ts                   # Per-agent themes
    ├── memory.ts                   # Conversation storage
    └── keys.server.ts              # API key management
```

## Security Note

API keys are:
- Stored in `.env.local` (git-ignored)
- Only accessed server-side
- Never exposed to the client bundle

For production deployment, use proper secrets management (e.g., Vercel Environment Variables, AWS Secrets Manager).
