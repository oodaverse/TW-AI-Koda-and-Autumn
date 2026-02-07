// =============================================================================
// Main Page — Three-Panel Chat Layout
// =============================================================================
"use client";

import { Flex, useToast } from "@chakra-ui/react";
import { ChakraProvider } from "@chakra-ui/react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useCallback, useEffect, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";

import { LeftPanel, type ConversationSummary } from "@/components/LeftPanel";
import { ChatPanel } from "@/components/ChatPanel";
import { RightToolbar, type ToolMode } from "@/components/RightToolbar";
import { AGENTS, type AgentId } from "@/lib/agents";
import { getAgentTheme } from "@/lib/themes";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const toast = useToast();

  // --- State ---
  const [activeAgent, setActiveAgent] = useState<AgentId>("koda");
  const [activeConversationId, setActiveConversationId] = useState<string>(() =>
    uuidv4()
  );
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [toolMode, setToolMode] = useState<ToolMode>("default");

  // Redirect to login if unauthenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const userId = useMemo(() => {
    if (session?.user && "id" in session.user) {
      return (session.user as { id: string }).id;
    }
    return session?.user?.name?.toLowerCase().replace(/\s+/g, "-") || "anonymous";
  }, [session]);

  const userName = session?.user?.name || "User";

  // --- Fetch conversations ---
  const fetchConversations = useCallback(async () => {
    try {
      const res = await fetch(`/api/conversations?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations || []);
      }
    } catch {
      // Non-blocking — conversation list is supplementary
      console.warn("[Home] Failed to fetch conversations");
    }
  }, [userId]);

  useEffect(() => {
    if (userId !== "anonymous") {
      fetchConversations();
    }
  }, [userId, fetchConversations]);

  // Refresh conversation list periodically
  useEffect(() => {
    const interval = setInterval(fetchConversations, 10000);
    return () => clearInterval(interval);
  }, [fetchConversations]);

  // --- Handlers ---
  const handleSelectAgent = useCallback((id: AgentId) => {
    setActiveAgent(id);
    setActiveConversationId(uuidv4());
    setToolMode("default");
  }, []);

  const handleNewConversation = useCallback(() => {
    setActiveConversationId(uuidv4());
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
  }, []);

  const handleDeleteConversation = useCallback(
    async (id: string) => {
      try {
        await fetch(
          `/api/conversations?userId=${userId}&conversationId=${id}`,
          { method: "DELETE" }
        );
        setConversations((prev) => prev.filter((c) => c.id !== id));
        if (id === activeConversationId) {
          setActiveConversationId(uuidv4());
        }
        toast({ title: "Chat deleted", status: "info", duration: 2000 });
      } catch {
        toast({ title: "Failed to delete", status: "error", duration: 3000 });
      }
    },
    [userId, activeConversationId, toast]
  );

  const handleSignOut = useCallback(() => {
    signOut({ callbackUrl: "/login" });
  }, []);

  const handleSelectTool = useCallback((mode: ToolMode) => {
    setToolMode((prev) => (prev === mode ? "default" : mode));
  }, []);

  // --- Agent config ---
  const agent = AGENTS[activeAgent];
  const theme = useMemo(() => getAgentTheme(activeAgent), [activeAgent]);

  // Loading state
  if (status === "loading") {
    return null;
  }

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <ChakraProvider theme={theme}>
      <Flex h="100vh" overflow="hidden" bg={activeAgent === "koda" ? "#0a0a0a" : "#08080f"}>
        {/* Left Panel — Agent Selector + History */}
        <LeftPanel
          activeAgent={activeAgent}
          onSelectAgent={handleSelectAgent}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelectConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={handleDeleteConversation}
        />

        {/* Center — Chat */}
        <ChatPanel
          agentId={activeAgent}
          agentName={agent.displayName}
          agentEmoji={agent.avatarEmoji}
          conversationId={activeConversationId}
          userId={userId}
          toolMode={toolMode}
        />

        {/* Right — Toolbar */}
        <RightToolbar
          activeAgent={activeAgent}
          activeToolMode={toolMode}
          onSelectTool={handleSelectTool}
          userName={userName}
          onSignOut={handleSignOut}
        />
      </Flex>
    </ChakraProvider>
  );
}
