import type { Metadata } from "next";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Twinny — Koda & Autumn",
  description: "Dual AI Agent Chat — Koda (xAI Grok) & Autumn (OpenRouter Llama)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ margin: 0, padding: 0, overflow: "hidden" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
