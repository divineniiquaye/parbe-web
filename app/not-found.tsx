import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { button } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-32 md:px-8">
        <p className="text-caption text-obsidian">404</p>
        <h1 className="text-heading-lg text-aubergine">This page is not here.</h1>
        <p className="max-w-xl text-subheading text-obsidian">
          The link may be out of date, or the page may have moved to the docs.
        </p>
        <div>
          <Link href="/" className={button.primary}>
            Back to the start
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
