import Link from "next/link";

import { site } from "@/lib/site";

import { Logo } from "./logo";
import { button, navLink } from "./ui";

const links = [
  { href: "/docs/", label: "Docs" },
  { href: "/docs/extensions/", label: "Extensions" },
  { href: "/plan/", label: "Plan" },
] as const;

// A pill-shaped bar on the page, as DESIGN.md describes. Navigation links hide below the md breakpoint;
// the primary action stays visible so the site is never without a way in.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 md:px-8">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-pill border border-ash bg-paper-white px-3 py-2 md:px-5"
      >
        <Link href="/" className="rounded-pill px-2 py-1 no-underline" aria-label="Parbe, home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={navLink}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={site.templateGenerator}
          target="_blank"
          rel="noopener noreferrer"
          className={button.primary}
        >
          Use the template
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens on GitHub in a new tab)</span>
        </a>
      </nav>
    </header>
  );
}
