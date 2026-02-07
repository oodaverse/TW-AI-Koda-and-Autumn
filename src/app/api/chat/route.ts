// =============================================================================
// Chat API Route — Direct OpenAI SDK for xAI & OpenRouter
// =============================================================================

import OpenAI from "openai";
import { OpenAIStream, StreamingTextResponse } from "ai";
import { getAgent, isValidAgentId, type AgentId } from "@/lib/agents";
import {
  XAI_API_KEY,
  XAI_BASE_URL,
  OPENROUTER_API_KEY,
  OPENROUTER_BASE_URL,
} from "@/lib/keys.server";
import {
  getConversation,
  createConversation,
  appendMessages,
  type StoredMessage,
} from "@/lib/memory";

export const runtime = "nodejs";
export const maxDuration = 60;

// Create OpenAI clients for both providers
const xaiClient = new OpenAI({
  apiKey: XAI_API_KEY,
  baseURL: XAI_BASE_URL,
});

const openrouterClient = new OpenAI({
  apiKey: OPENROUTER_API_KEY,
  baseURL: OPENROUTER_BASE_URL,
  defaultHeaders: {
    "HTTP-Referer": "https://twinny.app",
    "X-Title": "Twinny",
  },
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // --- Validate required fields ---
    const { messages, agentId, conversationId, userId, toolMode } = body as {
      messages: Array<{ role: string; content: string }>;
      agentId: string;
      conversationId: string;
      userId: string;
      toolMode?: string;
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "messages array is required and must not be empty." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!agentId || !isValidAgentId(agentId)) {
      return new Response(
        JSON.stringify({ error: `Invalid agentId: "${agentId}". Must be "koda" or "autumn".` }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!conversationId || typeof conversationId !== "string") {
      return new Response(
        JSON.stringify({ error: "conversationId is required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // --- Check for API keys ---
    if (!XAI_API_KEY || XAI_API_KEY === "your-xai-api-key-here") {
      return new Response(
        JSON.stringify({ 
          error: "xAI API key not configured. Please add XAI_API_KEY to your .env.local file. Get one from https://console.x.ai" 
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === "your-openrouter-api-key-here") {
      return new Response(
        JSON.stringify({ 
          error: "OpenRouter API key not configured. Please add OPENROUTER_API_KEY to your .env.local file. Get one from https://openrouter.ai/keys" 
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const resolvedUserId = userId || "anonymous";

    // --- Get agent config ---
    const agent = getAgent(agentId as AgentId);

    // --- Build tool mode augmentation for system prompt ---
    let toolAugmentation = "";
    if (toolMode) {
      const toolPrompts: Record<string, string> = {
        research: "\n\n[MODE: Research] — Provide well-sourced, thorough research. Cite reasoning and sources when possible.",
        coding: "\n\n[MODE: Coding] — Focus on producing clean, working code. Include error handling, types, and comments.",
        creative: "\n\n[MODE: Creative] — Be imaginative and expressive. Offer multiple creative options.",
        tasks: "\n\n[MODE: Tasks] — Help organize, prioritize, and break down tasks into actionable steps.",
        compare: "\n\n[MODE: Compare] — Compare options systematically with pros, cons, and recommendations.",
        calendar: "\n\n[MODE: Calendar] — Help plan schedules, deadlines, and time management.",
        image: "\n\n[MODE: Image Generation] — Describe images in vivid detail suitable for image generation prompts.",
      };
      toolAugmentation = toolPrompts[toolMode] ?? "";
    }

    const systemPrompt = agent.systemPrompt + toolAugmentation;

    // --- Ensure conversation exists in memory ---
    let conv = getConversation(resolvedUserId, conversationId);
    if (!conv) {
      conv = createConversation(resolvedUserId, agentId as AgentId, conversationId);
    }

    // --- Store the new user message ---
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.role === "user") {
      const storedMsg: StoredMessage = {
        role: "user",
        content: typeof lastMessage.content === "string" ? lastMessage.content : JSON.stringify(lastMessage.content),
        timestamp: Date.now(),
      };
      appendMessages(resolvedUserId, conversationId, [storedMsg]);
    }

    // --- Build messages array for OpenAI API ---
    const apiMessages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: systemPrompt },
      ...messages.map(m => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    // --- Select client based on agent ---
    const client = agent.provider === "xai" ? xaiClient : openrouterClient;
    
    // --- Call the streaming API ---
    const response = await client.chat.completions.create({
      model: agent.modelId,
      messages: apiMessages,
      temperature: agent.id === "koda" ? 0.3 : 0.7,
      max_tokens: 4096,
      stream: true,
    });

    // Convert to Vercel AI SDK stream
    const stream = OpenAIStream(response as any, {
      async onFinal(completion) {
        // Store assistant response in memory
        if (completion) {
          const assistantMsg: StoredMessage = {
            role: "assistant",
            content: completion,
            timestamp: Date.now(),
          };
          try {
            appendMessages(resolvedUserId, conversationId, [assistantMsg]);
          } catch (err) {
            console.error("[Memory] Failed to store assistant message:", err);
          }
        }
      },
    });

    return new StreamingTextResponse(stream);
  } catch (error: unknown) {
    console.error("[Chat API] Unhandled error:", error);

    // Extract meaningful error message
    let message = "An unexpected error occurred.";
    let status = 500;

    if (error instanceof Error) {
      message = error.message;
      if ("status" in error) {
        status = (error as { status: number }).status;
      }
      // Check for API key errors
      if (message.includes("API key") || message.includes("401") || message.includes("Unauthorized")) {
        message = "Invalid API key. Please check your API keys in .env.local file.";
        status = 401;
      }
    }

    return new Response(
      JSON.stringify({ error: message }),
      { status, headers: { "Content-Type": "application/json" } }
    );
  }
}
