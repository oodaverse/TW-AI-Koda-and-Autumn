// =============================================================================
// Chakra + Session Providers Wrapper
// =============================================================================
"use client";

import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import { SessionProvider } from "next-auth/react";
import { type ReactNode, useMemo } from "react";
import { getAgentTheme } from "@/lib/themes";

interface ProvidersProps {
  children: ReactNode;
  agentId?: string;
}

export function Providers({ children, agentId = "koda" }: ProvidersProps) {
  const theme = useMemo(() => getAgentTheme(agentId), [agentId]);

  return (
    <SessionProvider>
      <ColorModeScript initialColorMode="dark" />
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </SessionProvider>
  );
}
