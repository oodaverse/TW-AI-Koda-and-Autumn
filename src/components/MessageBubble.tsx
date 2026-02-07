// =============================================================================
// Message Bubble — Styled Chat Messages with Agent Theming
// =============================================================================
"use client";

import { Box, Flex, Text, HStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import type { AgentId } from "@/lib/agents";

const MotionBox = motion(Box);

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  agentId: AgentId;
  agentName?: string;
  index: number;
}

export function MessageBubble({
  role,
  content,
  agentId,
  agentName,
  index,
}: MessageBubbleProps) {
  const isUser = role === "user";
  const isKoda = agentId === "koda";

  // Agent gradient colors
  const agentBg = isKoda
    ? "linear-gradient(135deg, rgba(255,152,0,0.08) 0%, rgba(255,202,40,0.04) 100%)"
    : "linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(233,30,144,0.04) 100%)";

  const agentBorder = isKoda
    ? "rgba(255,152,0,0.12)"
    : "rgba(124,58,237,0.12)";

  const userBg = "rgba(255,255,255,0.04)";
  const userBorder = "rgba(255,255,255,0.06)";

  return (
    <MotionBox
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
      w="full"
    >
      <Flex
        justify={isUser ? "flex-end" : "flex-start"}
        w="full"
        px={2}
      >
        <Box
          maxW={isUser ? "75%" : "85%"}
          bg={isUser ? userBg : agentBg}
          border="1px solid"
          borderColor={isUser ? userBorder : agentBorder}
          borderRadius={isUser ? "2xl 2xl 4px 2xl" : "2xl 2xl 2xl 4px"}
          px={4}
          py={3}
          position="relative"
        >
          {/* Agent label */}
          {!isUser && agentName && (
            <HStack spacing={1.5} mb={1.5}>
              <Text fontSize="xs" fontWeight="700" color={isKoda ? "orange.400" : "purple.400"}>
                {isKoda ? "⚡" : "🌸"} {agentName}
              </Text>
            </HStack>
          )}

          {/* Message content */}
          <Text
            fontSize="sm"
            color="whiteAlpha.900"
            lineHeight="tall"
            whiteSpace="pre-wrap"
            wordBreak="break-word"
          >
            {content}
          </Text>
        </Box>
      </Flex>
    </MotionBox>
  );
}
