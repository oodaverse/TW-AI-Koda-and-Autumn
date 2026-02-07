// =============================================================================
// Left Panel — Agent Selector + Chat History
// =============================================================================
"use client";

import {
  Box,
  Flex,
  Heading,
  HStack,
  IconButton,
  Text,
  VStack,
  Badge,
  Tooltip,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlus,
  FiTrash2,
  FiMessageSquare,
} from "react-icons/fi";
import type { AgentId } from "@/lib/agents";

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

export interface ConversationSummary {
  id: string;
  agentId: AgentId;
  title: string;
  messageCount: number;
  updatedAt: number;
}

interface LeftPanelProps {
  activeAgent: AgentId;
  onSelectAgent: (id: AgentId) => void;
  conversations: ConversationSummary[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
}

export function LeftPanel({
  activeAgent,
  onSelectAgent,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
}: LeftPanelProps) {
  const isKoda = activeAgent === "koda";

  const filteredConversations = conversations.filter(
    (c) => c.agentId === activeAgent
  );

  return (
    <Flex
      direction="column"
      w="280px"
      minW="280px"
      h="100vh"
      bg={isKoda ? "rgba(10,10,10,0.95)" : "rgba(8,8,15,0.95)"}
      borderRight="1px solid"
      borderColor={isKoda ? "rgba(255,152,0,0.15)" : "rgba(124,58,237,0.15)"}
      backdropFilter="blur(20px)"
      overflow="hidden"
    >
      {/* Logo */}
      <Flex align="center" justify="center" py={5} px={4}>
        <Heading
          size="md"
          bgGradient={
            isKoda
              ? "linear(to-r, #ff9800, #ffca28)"
              : "linear(to-r, #7c3aed, #e91e90)"
          }
          bgClip="text"
          fontWeight="800"
          letterSpacing="tight"
        >
          Twinny
        </Heading>
      </Flex>

      {/* Agent Selector */}
      <HStack px={3} spacing={2} mb={4}>
        <AgentTab
          label="Koda"
          emoji="⚡"
          isActive={activeAgent === "koda"}
          onClick={() => onSelectAgent("koda")}
          activeBg="linear-gradient(135deg, rgba(255,152,0,0.2), rgba(255,202,40,0.1))"
          activeBorder="rgba(255,152,0,0.5)"
        />
        <AgentTab
          label="Autumn"
          emoji="🌸"
          isActive={activeAgent === "autumn"}
          onClick={() => onSelectAgent("autumn")}
          activeBg="linear-gradient(135deg, rgba(124,58,237,0.2), rgba(233,30,144,0.1))"
          activeBorder="rgba(124,58,237,0.5)"
        />
      </HStack>

      {/* New Chat */}
      <Box px={3} mb={3}>
        <MotionBox
          as="button"
          w="full"
          py={2.5}
          px={3}
          borderRadius="xl"
          border="1px dashed"
          borderColor={
            isKoda ? "rgba(255,152,0,0.3)" : "rgba(124,58,237,0.3)"
          }
          bg="transparent"
          color={isKoda ? "orange.300" : "purple.300"}
          fontSize="sm"
          fontWeight="600"
          display="flex"
          alignItems="center"
          gap={2}
          cursor="pointer"
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.03)" }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewConversation}
          _hover={{}}
        >
          <FiPlus size={16} />
          New Chat
        </MotionBox>
      </Box>

      {/* Chat History */}
      <VStack
        flex={1}
        overflow="auto"
        px={3}
        spacing={1}
        align="stretch"
        css={{
          "&::-webkit-scrollbar": { width: "4px" },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(255,255,255,0.1)",
            borderRadius: "4px",
          },
        }}
      >
        <Text
          fontSize="xs"
          color="whiteAlpha.400"
          fontWeight="600"
          textTransform="uppercase"
          letterSpacing="wider"
          px={1}
          mb={1}
        >
          Recent Chats
        </Text>

        <AnimatePresence>
          {filteredConversations.map((conv) => (
            <MotionFlex
              key={conv.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              align="center"
              px={3}
              py={2.5}
              borderRadius="lg"
              cursor="pointer"
              bg={
                conv.id === activeConversationId
                  ? isKoda
                    ? "rgba(255,152,0,0.1)"
                    : "rgba(124,58,237,0.1)"
                  : "transparent"
              }
              border="1px solid"
              borderColor={
                conv.id === activeConversationId
                  ? isKoda
                    ? "rgba(255,152,0,0.2)"
                    : "rgba(124,58,237,0.2)"
                  : "transparent"
              }
              _hover={{
                bg: isKoda
                  ? "rgba(255,152,0,0.05)"
                  : "rgba(124,58,237,0.05)",
              }}
              onClick={() => onSelectConversation(conv.id)}
              role="group"
            >
              <Box as={FiMessageSquare} size="14px" color="whiteAlpha.500" mr={2} flexShrink={0} />
              <Text
                flex={1}
                fontSize="sm"
                color="whiteAlpha.800"
                noOfLines={1}
              >
                {conv.title}
              </Text>
              <Badge
                fontSize="xs"
                bg="whiteAlpha.100"
                color="whiteAlpha.500"
                borderRadius="full"
                px={1.5}
                mr={1}
              >
                {conv.messageCount}
              </Badge>
              <IconButton
                aria-label="Delete"
                icon={<FiTrash2 size={12} />}
                size="xs"
                variant="ghost"
                color="whiteAlpha.300"
                _hover={{ color: "red.400" }}
                opacity={0}
                _groupHover={{ opacity: 1 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteConversation(conv.id);
                }}
              />
            </MotionFlex>
          ))}
        </AnimatePresence>

        {filteredConversations.length === 0 && (
          <Text
            fontSize="sm"
            color="whiteAlpha.300"
            textAlign="center"
            py={8}
          >
            No chats yet. Start a conversation!
          </Text>
        )}
      </VStack>

      {/* Agent Badge */}
      <Box px={3} py={4} borderTop="1px solid" borderColor="whiteAlpha.50">
        <HStack spacing={2}>
          <Text fontSize="lg">{isKoda ? "⚡" : "🌸"}</Text>
          <Box>
            <Text fontSize="sm" fontWeight="bold" color="whiteAlpha.900">
              {isKoda ? "Koda" : "Autumn"}
            </Text>
            <Text fontSize="xs" color="whiteAlpha.500">
              {isKoda ? "xAI Grok 4.1" : "Llama 3.3 70B"}
            </Text>
          </Box>
        </HStack>
      </Box>
    </Flex>
  );
}

// ---------------------------------------------------------------------------
// Agent Tab Button
// ---------------------------------------------------------------------------
function AgentTab({
  label,
  emoji,
  isActive,
  onClick,
  activeBg,
  activeBorder,
}: {
  label: string;
  emoji: string;
  isActive: boolean;
  onClick: () => void;
  activeBg: string;
  activeBorder: string;
}) {
  return (
    <Tooltip label={`Switch to ${label}`} placement="bottom" hasArrow>
      <MotionBox
        as="button"
        flex={1}
        py={2}
        px={3}
        borderRadius="xl"
        bg={isActive ? activeBg : "transparent"}
        border="1px solid"
        borderColor={isActive ? activeBorder : "transparent"}
        cursor="pointer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onClick}
        _hover={{}}
      >
        <HStack spacing={1.5} justify="center">
          <Text fontSize="sm">{emoji}</Text>
          <Text
            fontSize="sm"
            fontWeight={isActive ? "700" : "500"}
            color={isActive ? "white" : "whiteAlpha.500"}
          >
            {label}
          </Text>
        </HStack>
      </MotionBox>
    </Tooltip>
  );
}
