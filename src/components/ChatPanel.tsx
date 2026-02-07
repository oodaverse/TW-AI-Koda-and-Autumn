// =============================================================================
// Chat Panel — Main Chat Interface with Vercel AI SDK useChat
// =============================================================================
"use client";

import {
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  Text,
  VStack,
  Spinner,
  Badge,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "ai/react";
import { useEffect, useRef, useCallback } from "react";
import { FiSend, FiStopCircle } from "react-icons/fi";
import { MessageBubble } from "./MessageBubble";
import type { AgentId } from "@/lib/agents";
import type { ToolMode } from "./RightToolbar";

const MotionBox = motion(Box);

interface ChatPanelProps {
  agentId: AgentId;
  agentName: string;
  agentEmoji: string;
  conversationId: string;
  userId: string;
  toolMode: ToolMode;
}

export function ChatPanel({
  agentId,
  agentName,
  agentEmoji,
  conversationId,
  userId,
  toolMode,
}: ChatPanelProps) {
  const isKoda = agentId === "koda";
  const scrollRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    stop,
    error,
    setMessages,
  } = useChat({
    api: "/api/chat",
    id: conversationId,
    body: {
      agentId,
      conversationId,
      userId,
      toolMode: toolMode === "default" ? undefined : toolMode,
    },
  });

  // Clear messages when conversation changes
  useEffect(() => {
    setMessages([]);
  }, [conversationId, setMessages]);

  // Auto-scroll to bottom on new messages
  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Accent colors
  const accentColor = isKoda ? "#ff9800" : "#7c3aed";
  const accentGradient = isKoda
    ? "linear(to-r, #ff9800, #ffca28)"
    : "linear(to-r, #7c3aed, #e91e90)";
  const inputBorderFocus = isKoda ? "orange.500" : "purple.500";

  return (
    <Flex
      direction="column"
      flex={1}
      h="100vh"
      bg={isKoda ? "#0a0a0a" : "#08080f"}
      position="relative"
      overflow="hidden"
    >
      {/* Background glow effect */}
      <Box
        position="absolute"
        top="-200px"
        left="50%"
        transform="translateX(-50%)"
        w="600px"
        h="400px"
        borderRadius="full"
        bg={
          isKoda
            ? "radial-gradient(circle, rgba(255,152,0,0.06) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)"
        }
        filter="blur(60px)"
        pointerEvents="none"
      />

      {/* Header */}
      <Flex
        align="center"
        justify="space-between"
        px={6}
        py={4}
        borderBottom="1px solid"
        borderColor={
          isKoda ? "rgba(255,152,0,0.08)" : "rgba(124,58,237,0.08)"
        }
        bg={
          isKoda ? "rgba(10,10,10,0.8)" : "rgba(8,8,15,0.8)"
        }
        backdropFilter="blur(10px)"
        zIndex={10}
      >
        <HStack spacing={3}>
          <MotionBox
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Text fontSize="xl">{agentEmoji}</Text>
          </MotionBox>
          <Box>
            <Text
              fontWeight="700"
              fontSize="md"
              bgGradient={accentGradient}
              bgClip="text"
            >
              {agentName}
            </Text>
            <Text fontSize="xs" color="whiteAlpha.500">
              {isKoda ? "xAI Grok 4.1 Fast" : "Meta Llama 3.3 70B"}
            </Text>
          </Box>
        </HStack>
        <HStack spacing={2}>
          {toolMode !== "default" && (
            <Badge
              bg={`${accentColor}22`}
              color={accentColor}
              fontSize="xs"
              borderRadius="full"
              px={2.5}
              py={0.5}
              textTransform="capitalize"
            >
              {toolMode}
            </Badge>
          )}
          {isLoading && (
            <HStack spacing={1.5}>
              <Spinner size="xs" color={accentColor} />
              <Text fontSize="xs" color="whiteAlpha.500">
                Thinking...
              </Text>
            </HStack>
          )}
        </HStack>
      </Flex>

      {/* Messages Area */}
      <VStack
        ref={scrollRef}
        flex={1}
        overflow="auto"
        spacing={4}
        py={6}
        px={4}
        align="stretch"
        css={{
          "&::-webkit-scrollbar": { width: "6px" },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(255,255,255,0.08)",
            borderRadius: "6px",
          },
        }}
      >
        {messages.length === 0 && (
          <Flex
            flex={1}
            align="center"
            justify="center"
            direction="column"
            minH="60vh"
          >
            <MotionBox
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <VStack spacing={4}>
                <Text fontSize="5xl">{agentEmoji}</Text>
                <Text
                  fontSize="xl"
                  fontWeight="700"
                  bgGradient={accentGradient}
                  bgClip="text"
                >
                  Hey, I&apos;m {agentName}
                </Text>
                <Text
                  fontSize="sm"
                  color="whiteAlpha.500"
                  textAlign="center"
                  maxW="400px"
                >
                  {isKoda
                    ? "Your professional tech and business partner. Ask me anything about code, architecture, or strategy."
                    : "Your creative companion and emotional anchor. Let's brainstorm, write, or just chat."}
                </Text>
              </VStack>
            </MotionBox>
          </Flex>
        )}

        <AnimatePresence>
          {messages.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              role={msg.role as "user" | "assistant"}
              content={msg.content}
              agentId={agentId}
              agentName={msg.role === "assistant" ? agentName : undefined}
              index={i}
            />
          ))}
        </AnimatePresence>
      </VStack>

      {/* Error display */}
      {error && (
        <Box px={6} py={2}>
          <Text fontSize="sm" color="red.400">
            ⚠ {error.message || "Something went wrong. Please try again."}
          </Text>
        </Box>
      )}

      {/* Input Area */}
      <Box
        px={6}
        py={4}
        borderTop="1px solid"
        borderColor={
          isKoda ? "rgba(255,152,0,0.08)" : "rgba(124,58,237,0.08)"
        }
        bg={
          isKoda ? "rgba(10,10,10,0.9)" : "rgba(8,8,15,0.9)"
        }
        backdropFilter="blur(10px)"
      >
        <form onSubmit={handleSubmit}>
          <HStack spacing={3}>
            <Input
              placeholder={`Message ${agentName}...`}
              size="lg"
              bg="rgba(255,255,255,0.03)"
              border="1px solid"
              borderColor="rgba(255,255,255,0.08)"
              borderRadius="xl"
              color="white"
              _placeholder={{ color: "whiteAlpha.300" }}
              _hover={{ borderColor: "rgba(255,255,255,0.15)" }}
              _focus={{
                borderColor: inputBorderFocus,
                boxShadow: `0 0 0 1px ${accentColor}`,
              }}
              value={input}
              onChange={handleInputChange}
              transition="all 0.2s ease"
            />
            {isLoading ? (
              <IconButton
                aria-label="Stop"
                icon={<FiStopCircle size={20} />}
                size="lg"
                borderRadius="xl"
                bg="red.500"
                color="white"
                _hover={{ bg: "red.600" }}
                onClick={stop}
              />
            ) : (
              <IconButton
                aria-label="Send"
                icon={<FiSend size={20} />}
                size="lg"
                borderRadius="xl"
                bg={accentColor}
                color={isKoda ? "black" : "white"}
                _hover={{
                  transform: "translateY(-1px)",
                  boxShadow: `0 4px 20px ${accentColor}44`,
                }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.2s ease"
                type="submit"
                isDisabled={!input.trim()}
              />
            )}
          </HStack>
        </form>
      </Box>
    </Flex>
  );
}
