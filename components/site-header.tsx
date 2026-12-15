import Link from "next/link";

import { Logo } from "./logo";
import { SiteNav } from "./site-nav";

// The pill navigation bar from DESIGN.md: a paper-white capsule apart from the page, with the logo on the left,
// the links with their menus and the search button in the middle, and the primary action on the right.
// Below md, the links and the action move into a menu so the bar still fits a phone.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 md:px-8">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-pill border border-ash bg-paper-white py-2 pl-3 pr-2 md:gap-12 md:pl-6"
      >
        <Link
          href="/"
          className="rounded-pill px-2 py-1 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
          aria-label="Parbe, home"
        >
          <Logo />
        </Link>
        <SiteNav />
      </nav>
    </header>
  );
}
