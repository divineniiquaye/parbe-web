import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";

import { site } from "@/lib/site";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{ title: `${site.name} docs`, url: "/" }}
      links={[
        { type: "main", text: "Plan a project", url: "/plan/" },
        { type: "main", text: "Template", url: site.templateRepository, external: true },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
