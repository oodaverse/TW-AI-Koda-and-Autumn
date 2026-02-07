// =============================================================================
// Per-Agent Chakra UI Themes
// =============================================================================
// Koda:   Platinum, Orange, Black, Yellow outline
// Autumn: Blue, Pink, Purple, Black, Platinum outline

import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const baseConfig: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

// ---------------------------------------------------------------------------
// Koda Theme — Platinum / Orange / Black / Yellow
// ---------------------------------------------------------------------------
export const kodaTheme = extendTheme({
  config: baseConfig,
  styles: {
    global: {
      "html, body": {
        bg: "#0a0a0a",
        color: "#e5e5e5",
      },
    },
  },
  colors: {
    brand: {
      50: "#fff8e1",
      100: "#ffecb3",
      200: "#ffe082",
      300: "#ffd54f",
      400: "#ffca28",
      500: "#ff9800", // Primary orange
      600: "#fb8c00",
      700: "#f57c00",
      800: "#ef6c00",
      900: "#e65100",
    },
    accent: {
      50: "#fffde7",
      100: "#fff9c4",
      200: "#fff59d",
      300: "#fff176",
      400: "#ffee58",
      500: "#ffeb3b", // Yellow
      600: "#fdd835",
      700: "#fbc02d",
      800: "#f9a825",
      900: "#f57f17",
    },
    platinum: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#eeeeee",
      300: "#e0e0e0",
      400: "#bdbdbd",
      500: "#9e9e9e",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#212121",
    },
    surface: {
      bg: "#0a0a0a",
      card: "#141414",
      cardHover: "#1a1a1a",
      border: "#2a2a2a",
      borderAccent: "#ffca28",
    },
  },
  components: {
    Button: {
      variants: {
        agent: {
          bg: "brand.500",
          color: "black",
          fontWeight: "bold",
          _hover: { bg: "brand.600", transform: "translateY(-1px)", boxShadow: "lg" },
          _active: { bg: "brand.700" },
          transition: "all 0.2s ease",
        },
      },
    },
  },
});

// ---------------------------------------------------------------------------
// Autumn Theme — Blue / Pink / Purple / Black / Platinum
// ---------------------------------------------------------------------------
export const autumnTheme = extendTheme({
  config: baseConfig,
  styles: {
    global: {
      "html, body": {
        bg: "#08080f",
        color: "#e5e5f0",
      },
    },
  },
  colors: {
    brand: {
      50: "#fce4ec",
      100: "#f8bbd0",
      200: "#f48fb1",
      300: "#f06292",
      400: "#ec407a",
      500: "#e91e90", // Primary pink
      600: "#d81b60",
      700: "#c2185b",
      800: "#ad1457",
      900: "#880e4f",
    },
    accent: {
      50: "#ede7f6",
      100: "#d1c4e9",
      200: "#b39ddb",
      300: "#9575cd",
      400: "#7e57c2",
      500: "#7c3aed", // Purple
      600: "#5e35b1",
      700: "#512da8",
      800: "#4527a0",
      900: "#311b92",
    },
    blue: {
      50: "#e3f2fd",
      100: "#bbdefb",
      200: "#90caf9",
      300: "#64b5f6",
      400: "#42a5f5",
      500: "#3b82f6", // Blue
      600: "#1e88e5",
      700: "#1976d2",
      800: "#1565c0",
      900: "#0d47a1",
    },
    platinum: {
      50: "#f0f0f5",
      100: "#e0e0ea",
      200: "#c5c5d5",
      300: "#a8a8c0",
      400: "#8888a8",
      500: "#9e9eb5",
      600: "#757590",
      700: "#616178",
      800: "#424260",
      900: "#212140",
    },
    surface: {
      bg: "#08080f",
      card: "#0f0f1a",
      cardHover: "#161625",
      border: "#1e1e35",
      borderAccent: "#9e9eb5",
    },
  },
  components: {
    Button: {
      variants: {
        agent: {
          bg: "brand.500",
          color: "white",
          fontWeight: "bold",
          _hover: { bg: "brand.600", transform: "translateY(-1px)", boxShadow: "lg" },
          _active: { bg: "brand.700" },
          transition: "all 0.2s ease",
        },
      },
    },
  },
});

// Map agent ID to theme
export function getAgentTheme(agentId: string) {
  return agentId === "autumn" ? autumnTheme : kodaTheme;
}
