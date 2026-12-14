import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import { RevealFallback } from "@/components/reveal-fallback";
import { RootProvider } from "@/components/root-provider";
import { site } from "@/lib/site";

import "./global.css";

// Inter is the stand-in for the typeface in DESIGN.md. Its variable font covers weight 350.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh">
        <div className="scroll-progress" aria-hidden="true" />
        <RevealFallback />
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
