import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { seeMore } from "./ui";

// The reference's "See more" link: a ghost lavender pill with a small diagonal arrow after the text.
// Internal paths go through next/link, so the base path applies. External links open in a new tab and say so.
export function SeeMore({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const icon = <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />;

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${seeMore} ${className}`}
      >
        {children}
        {icon}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={`${seeMore} ${className}`}>
      {children}
      {icon}
    </Link>
  );
}
