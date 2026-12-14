import Link from "next/link";

import { site } from "@/lib/site";

import { Logo } from "./logo";

const repositories = [
  { href: site.templateRepository, label: "parbe, the template" },
  { href: site.siteRepository, label: "parbe-web, this site" },
  { href: site.skillsRepository, label: "parbe-skills, agent skills" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-bone">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-body-sm text-obsidian">{site.description}</p>
        </div>

        <nav aria-label="Site">
          <h2 className="text-caption text-obsidian">Site</h2>
          <ul className="mt-3 flex flex-col gap-2 text-body-sm">
            <li>
              <Link href="/docs/" className="text-aubergine underline-offset-4 hover:underline">
                Docs
              </Link>
            </li>
            <li>
              <Link
                href="/docs/extensions/"
                className="text-aubergine underline-offset-4 hover:underline"
              >
                Extensions
              </Link>
            </li>
            <li>
              <Link href="/plan/" className="text-aubergine underline-offset-4 hover:underline">
                Plan a project
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Repositories">
          <h2 className="text-caption text-obsidian">Repositories</h2>
          <ul className="mt-3 flex flex-col gap-2 text-body-sm">
            {repositories.map((repo) => (
              <li key={repo.href}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-aubergine underline-offset-4 hover:underline"
                >
                  {repo.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ash">
        <p className="mx-auto max-w-[1200px] px-6 py-6 text-caption text-obsidian md:px-8">
          Released under the{" "}
          <a
            href={`${site.templateRepository}/blob/main/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-aubergine underline-offset-4 hover:underline"
          >
            MIT License
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
