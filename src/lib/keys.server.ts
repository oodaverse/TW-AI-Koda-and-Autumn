// =============================================================================
// API Keys — Server-Side Only
// =============================================================================
// Keys are loaded from environment variables (.env.local)
// NEVER expose these to the client-side code

// xAI API key for Koda (Grok 4.1)
// Get yours from: https://console.x.ai
export const XAI_API_KEY = process.env.XAI_API_KEY || "";

// xAI base URL
export const XAI_BASE_URL = "https://api.x.ai/v1";

// OpenRouter API key for Autumn (Llama 3.3 70B)
// Get yours from: https://openrouter.ai/keys
export const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "";

// OpenRouter base URL
export const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
