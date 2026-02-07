// =============================================================================
// Server-Side Chat Memory — Per User, Per Agent
// =============================================================================
// In production, replace with a database. This in-memory store is suitable for
// development and single-instance deployments.

import type { AgentId } from "./agents";

export interface StoredMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  agentId: AgentId;
  userId: string;
  title: string;
  messages: StoredMessage[];
  createdAt: number;
  updatedAt: number;
}

// Max messages kept per conversation to prevent unbounded memory growth
const MAX_MESSAGES_PER_CONVERSATION = 200;

// In-memory store: userId -> conversationId -> Conversation
const memoryStore = new Map<string, Map<string, Conversation>>();

function getUserStore(userId: string): Map<string, Conversation> {
  let store = memoryStore.get(userId);
  if (!store) {
    store = new Map();
    memoryStore.set(userId, store);
  }
  return store;
}

export function getConversation(userId: string, conversationId: string): Conversation | null {
  const store = getUserStore(userId);
  return store.get(conversationId) ?? null;
}

export function getConversationsForAgent(userId: string, agentId: AgentId): Conversation[] {
  const store = getUserStore(userId);
  const results: Conversation[] = [];
  for (const conv of store.values()) {
    if (conv.agentId === agentId) {
      results.push(conv);
    }
  }
  // Most recent first
  results.sort((a, b) => b.updatedAt - a.updatedAt);
  return results;
}

export function getAllConversations(userId: string): Conversation[] {
  const store = getUserStore(userId);
  const results = Array.from(store.values());
  results.sort((a, b) => b.updatedAt - a.updatedAt);
  return results;
}

export function createConversation(
  userId: string,
  agentId: AgentId,
  conversationId: string,
  title?: string
): Conversation {
  const store = getUserStore(userId);
  const now = Date.now();
  const conversation: Conversation = {
    id: conversationId,
    agentId,
    userId,
    title: title ?? "New Chat",
    messages: [],
    createdAt: now,
    updatedAt: now,
  };
  store.set(conversationId, conversation);
  return conversation;
}

export function appendMessages(
  userId: string,
  conversationId: string,
  messages: StoredMessage[]
): void {
  const store = getUserStore(userId);
  const conv = store.get(conversationId);
  if (!conv) {
    throw new Error(`Conversation "${conversationId}" not found for user "${userId}"`);
  }

  conv.messages.push(...messages);

  // Enforce max cap — keep the most recent messages
  if (conv.messages.length > MAX_MESSAGES_PER_CONVERSATION) {
    conv.messages = conv.messages.slice(-MAX_MESSAGES_PER_CONVERSATION);
  }

  conv.updatedAt = Date.now();

  // Auto-title from first user message
  if (conv.title === "New Chat") {
    const firstUserMsg = conv.messages.find((m) => m.role === "user");
    if (firstUserMsg) {
      conv.title = firstUserMsg.content.slice(0, 60) + (firstUserMsg.content.length > 60 ? "…" : "");
    }
  }
}

export function deleteConversation(userId: string, conversationId: string): boolean {
  const store = getUserStore(userId);
  return store.delete(conversationId);
}
