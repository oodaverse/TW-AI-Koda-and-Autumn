// =============================================================================
// Right Toolbar — Slim Vertical Tool Selector
// =============================================================================
"use client";

import {
  Box,
  Flex,
  IconButton,
  Tooltip,
  VStack,
  Divider,
  Text,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FiCpu,
  FiSearch,
  FiImage,
  FiColumns,
  FiCode,
  FiCheckSquare,
  FiCalendar,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import type { AgentId } from "@/lib/agents";

const MotionBox = motion(Box);

export type ToolMode =
  | "default"
  | "research"
  | "image"
  | "compare"
  | "coding"
  | "tasks"
  | "calendar";

interface RightToolbarProps {
  activeAgent: AgentId;
  activeToolMode: ToolMode;
  onSelectTool: (mode: ToolMode) => void;
  userName?: string;
  onSignOut: () => void;
}

const TOOLS: { mode: ToolMode; icon: React.ElementType; label: string }[] = [
  { mode: "default", icon: FiCpu, label: "Agent Mode" },
  { mode: "research", icon: FiSearch, label: "Research" },
  { mode: "image", icon: FiImage, label: "Image Gen" },
  { mode: "compare", icon: FiColumns, label: "Compare" },
  { mode: "coding", icon: FiCode, label: "Coding" },
  { mode: "tasks", icon: FiCheckSquare, label: "Tasks" },
  { mode: "calendar", icon: FiCalendar, label: "Calendar" },
];

export function RightToolbar({
  activeAgent,
  activeToolMode,
  onSelectTool,
  userName,
  onSignOut,
}: RightToolbarProps) {
  const isKoda = activeAgent === "koda";

  const accentColor = isKoda ? "#ff9800" : "#7c3aed";
  const accentColorAlpha = isKoda
    ? "rgba(255,152,0,0.15)"
    : "rgba(124,58,237,0.15)";
  const borderColorAlpha = isKoda
    ? "rgba(255,152,0,0.1)"
    : "rgba(124,58,237,0.1)";

  return (
    <Flex
      direction="column"
      align="center"
      w="56px"
      minW="56px"
      h="100vh"
      bg={isKoda ? "rgba(10,10,10,0.95)" : "rgba(8,8,15,0.95)"}
      borderLeft="1px solid"
      borderColor={borderColorAlpha}
      backdropFilter="blur(20px)"
      py={3}
    >
      {/* Tool Buttons */}
      <VStack spacing={1} flex={1}>
        {TOOLS.map((tool) => {
          const isActive = activeToolMode === tool.mode;
          return (
            <Tooltip
              key={tool.mode}
              label={tool.label}
              placement="left"
              hasArrow
              bg="gray.800"
              color="white"
              fontSize="xs"
            >
              <Box position="relative">
                {isActive && (
                  <MotionBox
                    layoutId="tool-indicator"
                    position="absolute"
                    left="-3px"
                    top="50%"
                    transform="translateY(-50%)"
                    w="3px"
                    h="20px"
                    borderRadius="full"
                    bg={accentColor}
                  />
                )}
                <IconButton
                  aria-label={tool.label}
                  icon={<tool.icon size={18} />}
                  size="sm"
                  variant="ghost"
                  color={isActive ? accentColor : "whiteAlpha.500"}
                  bg={isActive ? accentColorAlpha : "transparent"}
                  borderRadius="lg"
                  _hover={{
                    bg: accentColorAlpha,
                    color: accentColor,
                  }}
                  transition="all 0.2s ease"
                  onClick={() => onSelectTool(tool.mode)}
                />
              </Box>
            </Tooltip>
          );
        })}
      </VStack>

      <Divider borderColor="whiteAlpha.100" w="60%" my={2} />

      {/* User / Sign Out */}
      <VStack spacing={1}>
        <Tooltip
          label={userName || "User"}
          placement="left"
          hasArrow
          bg="gray.800"
          color="white"
          fontSize="xs"
        >
          <IconButton
            aria-label="Profile"
            icon={<FiUser size={16} />}
            size="sm"
            variant="ghost"
            color="whiteAlpha.400"
            borderRadius="lg"
            _hover={{ color: "whiteAlpha.700" }}
          />
        </Tooltip>
        <Tooltip
          label="Sign Out"
          placement="left"
          hasArrow
          bg="gray.800"
          color="white"
          fontSize="xs"
        >
          <IconButton
            aria-label="Sign Out"
            icon={<FiLogOut size={16} />}
            size="sm"
            variant="ghost"
            color="whiteAlpha.400"
            borderRadius="lg"
            _hover={{ color: "red.400" }}
            onClick={onSignOut}
          />
        </Tooltip>
      </VStack>
    </Flex>
  );
}
