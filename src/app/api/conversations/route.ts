// =============================================================================
// Conversations API — List & Manage Stored Conversations
// =============================================================================

import { NextResponse } from "next/server";
import { getAllConversations, deleteConversation } from "@/lib/memory";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || "anonymous";
    const conversations = getAllConversations(userId);

    // Return lightweight summaries (not full message bodies)
    const summaries = conversations.map((c) => ({
      id: c.id,
      agentId: c.agentId,
      title: c.title,
      messageCount: c.messages.length,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    }));

    return NextResponse.json({ conversations: summaries });
  } catch (error: unknown) {
    console.error("[Conversations API] GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch conversations." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || "anonymous";
    const conversationId = searchParams.get("conversationId");

    if (!conversationId) {
      return NextResponse.json(
        { error: "conversationId query param is required." },
        { status: 400 }
      );
    }

    const deleted = deleteConversation(userId, conversationId);
    return NextResponse.json({ deleted });
  } catch (error: unknown) {
    console.error("[Conversations API] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete conversation." },
      { status: 500 }
    );
  }
}
