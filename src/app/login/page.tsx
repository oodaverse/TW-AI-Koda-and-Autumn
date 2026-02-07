// =============================================================================
// Login Page — Simple Username Auth
// =============================================================================
"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { signIn } from "next-auth/react";
import { useState } from "react";

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleLogin = async () => {
    const trimmed = username.trim();
    if (!trimmed) {
      toast({
        title: "Please enter a username",
        status: "warning",
        duration: 3000,
      });
      return;
    }

    setLoading(true);
    try {
      // Use redirect: false to get the result and handle redirect manually
      const result = await signIn("credentials", {
        username: trimmed,
        redirect: false,
      });

      if (result?.error) {
        toast({
          title: "Login failed",
          description: result.error,
          status: "error",
          duration: 4000,
        });
        setLoading(false);
      } else if (result?.ok) {
        // Successful login - redirect to home
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "An error occurred",
        status: "error",
        duration: 4000,
      });
      setLoading(false);
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="#0a0a0a"
      position="relative"
      overflow="hidden"
    >
      {/* Animated background orbs */}
      <MotionBox
        position="absolute"
        top="-20%"
        left="-10%"
        w="500px"
        h="500px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(255,152,0,0.15) 0%, transparent 70%)"
        filter="blur(80px)"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <MotionBox
        position="absolute"
        bottom="-20%"
        right="-10%"
        w="500px"
        h="500px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)"
        filter="blur(80px)"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <MotionFlex
        direction="column"
        align="center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <VStack
          spacing={6}
          p={10}
          bg="rgba(20,20,20,0.8)"
          backdropFilter="blur(20px)"
          borderRadius="2xl"
          border="1px solid"
          borderColor="rgba(255,255,255,0.08)"
          boxShadow="0 25px 60px rgba(0,0,0,0.5)"
          minW="380px"
        >
          <VStack spacing={1}>
            <Heading
              size="lg"
              bgGradient="linear(to-r, #ff9800, #7c3aed)"
              bgClip="text"
              fontWeight="800"
            >
              Twinny
            </Heading>
            <Text color="whiteAlpha.600" fontSize="sm">
              Meet Koda ⚡ &amp; Autumn 🌸
            </Text>
          </VStack>

          <Input
            placeholder="Enter your name..."
            size="lg"
            bg="rgba(255,255,255,0.05)"
            border="1px solid"
            borderColor="rgba(255,255,255,0.1)"
            color="white"
            _placeholder={{ color: "whiteAlpha.400" }}
            _hover={{ borderColor: "rgba(255,255,255,0.2)" }}
            _focus={{
              borderColor: "#ff9800",
              boxShadow: "0 0 0 1px #ff9800",
            }}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
          />

          <Button
            w="full"
            size="lg"
            bg="linear-gradient(135deg, #ff9800 0%, #e91e90 100%)"
            color="white"
            fontWeight="bold"
            _hover={{
              transform: "translateY(-2px)",
              boxShadow: "0 10px 30px rgba(255,152,0,0.3)",
            }}
            _active={{ transform: "translateY(0)" }}
            transition="all 0.2s ease"
            isLoading={loading}
            onClick={handleLogin}
          >
            Enter Twinny
          </Button>
        </VStack>
      </MotionFlex>
    </Flex>
  );
}
