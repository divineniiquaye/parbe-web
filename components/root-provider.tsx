"use client";

import { RootProvider as FumadocsRootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";

import DocsSearchDialog from "./docs-search-dialog";

// One provider for the whole site. The site is light only, so the Fumadocs theme switcher is off.
export function RootProvider({ children }: { children: ReactNode }) {
  return (
    <FumadocsRootProvider theme={{ enabled: false }} search={{ SearchDialog: DocsSearchDialog }}>
      {children}
    </FumadocsRootProvider>
  );
}
