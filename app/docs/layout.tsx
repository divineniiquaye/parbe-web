import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";

import { Logo } from "@/components/logo";
import { site } from "@/lib/site";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: (
          <span className="inline-flex items-center gap-2">
            <Logo />
            <span className="rounded-pill bg-ghost-lavender px-2 py-0.5 text-caption text-aubergine">
              Docs
            </span>
          </span>
        ),
        url: "/",
      }}
      // The site is light only, so the docs show no theme switch.
      themeSwitch={{ enabled: false }}
      links={[
        { type: "main", text: "Plan a project", url: "/plan/" },
        { type: "main", text: "Template", url: site.templateRepository, external: true },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
