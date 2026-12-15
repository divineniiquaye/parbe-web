"use client";

import { useSearchContext } from "fumadocs-ui/contexts/search";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { site } from "@/lib/site";

import { button, navLink } from "./ui";

type Item = { href: string; label: string };
type Group = { label: string; items: readonly Item[] };

// Every link here is an existing page; the menus only group them.
const groups: readonly Group[] = [
  {
    label: "Docs",
    items: [
      { href: "/docs/", label: "Overview" },
      { href: "/docs/getting-started/", label: "Quickstart" },
      { href: "/docs/architecture/", label: "Architecture" },
      { href: "/docs/configuration/", label: "Environment variables" },
      { href: "/docs/operations/", label: "Operations" },
    ],
  },
  {
    label: "Build",
    items: [
      { href: "/docs/apps-web/", label: "Web app" },
      { href: "/docs/apps-admin/", label: "Admin app" },
      { href: "/docs/apps-api/", label: "API" },
      { href: "/docs/packages-authentication/", label: "Authentication" },
      { href: "/docs/packages-tenancy/", label: "Organizations and roles" },
      { href: "/docs/packages-audit-log/", label: "Audit log" },
    ],
  },
  {
    label: "Extensions",
    items: [
      { href: "/docs/extensions/", label: "All extensions" },
      { href: "/docs/extensions/email/", label: "Email" },
      { href: "/docs/extensions/payments/", label: "Payments" },
      { href: "/docs/extensions/uploads/", label: "File uploads" },
      { href: "/docs/extensions/webhooks-and-jobs/", label: "Webhooks and jobs" },
      { href: "/docs/extensions/sso-and-scim/", label: "SSO and SCIM" },
      { href: "/docs/extensions/security/", label: "Security" },
      { href: "/docs/extensions/mobile/", label: "Mobile apps" },
    ],
  },
];

const menuLink =
  "flex min-h-11 items-center rounded-pill px-4 text-body-sm text-aubergine no-underline " +
  "transition-colors duration-150 hover:bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-aubergine";

function SearchButton() {
  const { setOpenSearch, enabled } = useSearchContext();
  if (!enabled) return null;
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      aria-label="Search the docs"
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill text-aubergine transition-colors duration-150 hover:bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
    >
      <Search aria-hidden="true" className="size-5" strokeWidth={1.75} />
    </button>
  );
}

// Primary navigation: the links with menus, the search button and, below md, a menu for all of it.
export function SiteNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  // Following a link closes every panel.
  const close = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  // Escape closes and returns focus to the control that opened the panel; a click outside closes.
  useEffect(() => {
    if (!open && !mobileOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const id = open ? `${baseId}-${open}-button` : `${baseId}-mobile-button`;
      setOpen(null);
      setMobileOpen(false);
      document.getElementById(id)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, mobileOpen, baseId]);

  return (
    <div ref={rootRef} className="flex items-center gap-2 md:gap-6">
      <ul className="hidden items-center gap-1 md:flex">
        {groups.map((group) => {
          const isOpen = open === group.label;
          const panelId = `${baseId}-${group.label}-panel`;
          return (
            <li key={group.label} className="relative">
              <button
                type="button"
                id={`${baseId}-${group.label}-button`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : group.label)}
                className={`${navLink} ${isOpen ? "bg-bone" : ""}`}
              >
                {group.label}
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={`size-4 transition-transform duration-150 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id={panelId}
                hidden={!isOpen}
                className="menu-panel absolute left-0 top-full z-50 mt-3 w-64 rounded-card border border-ash bg-paper-white p-2"
              >
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={menuLink} onClick={close}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
        <li>
          <Link href="/plan/" className={navLink} onClick={close}>
            Plan
          </Link>
        </li>
      </ul>

      <SearchButton />

      <a
        href={site.templateGenerator}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button.header} max-md:hidden`}
      >
        Use the template
        <span className="sr-only">(opens on GitHub in a new tab)</span>
      </a>

      <button
        type="button"
        id={`${baseId}-mobile-button`}
        aria-expanded={mobileOpen}
        aria-controls={`${baseId}-mobile-panel`}
        onClick={() => setMobileOpen((value) => !value)}
        className={`${navLink} md:hidden`}
      >
        {mobileOpen ? (
          <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        )}
        Menu
      </button>

      <div
        id={`${baseId}-mobile-panel`}
        hidden={!mobileOpen}
        className="menu-panel absolute inset-x-0 top-full z-50 mt-3 max-h-[75dvh] overflow-y-auto rounded-card border border-ash bg-paper-white p-4 md:hidden"
      >
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              <p className="px-4 text-caption text-obsidian">{group.label}</p>
              <ul className="flex flex-col">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={menuLink} onClick={close}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col gap-3 border-t border-ash pt-4">
            <Link href="/plan/" className={button.secondary} onClick={close}>
              Plan a project
            </Link>
            <a
              href={site.templateGenerator}
              target="_blank"
              rel="noopener noreferrer"
              className={button.header}
            >
              Use the template
              <span className="sr-only">(opens on GitHub in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
