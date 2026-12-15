import { Building2, KeyRound, MailPlus, ScrollText, Server, Wrench } from "lucide-react";
import Link from "next/link";

import { MarkLetter } from "@/components/mark-letter";
import { SeeMore } from "@/components/see-more";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { badge, button, card, eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

// The page uses the three hero modes in DESIGN.md: the dark hero, a light hero with the mark in its headline,
// and the dusk panel as the tonal bridge. Light and aubergine sections alternate between them. Every surface is a
// flat colour. Nothing on the page animates; the Parbe logo in the bar is the one moving element (DESIGN.md "Motion").

const capabilities = [
  {
    title: "Identity",
    icon: KeyRound,
    body: "Email and password sign-up with verified addresses, and one-time codes by email, through Better Auth. Tokens stay on the server; the browser never calls the API.",
  },
  {
    title: "Organizations and roles",
    icon: Building2,
    body: "Owner, admin and member, read from the membership and never from a token. Every organization-scoped query filters by org_id.",
  },
  {
    title: "Invitations",
    icon: MailPlus,
    body: "Invitations match a verified email address. The template records them, and you choose how they reach the person.",
  },
  {
    title: "Audit log",
    icon: ScrollText,
    body: "One row per write, in the same transaction as the write. Sensitive values are redacted before anything is stored.",
  },
  {
    title: "Rust API",
    icon: Server,
    body: "Axum, SQLx and PostgreSQL 17, with one error envelope, a request id on every response and an access log that never records secrets.",
  },
  {
    title: "Operations",
    icon: Wrench,
    body: "mise tasks, CI, git hooks, migrations that run apart from startup, and deployment notes for each deployable part.",
  },
] as const;

const section = "mx-auto max-w-[1200px] px-6 py-24 md:px-8 md:py-32";
// The head of a section: eyebrow and heading on the left, its "See more" link on the right from md up.
const sectionHead = "flex flex-col gap-8 md:flex-row md:items-end md:justify-between";
const iconChip =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-pill bg-ghost-lavender text-aubergine";
const sectionHeading = "text-[2.5rem] leading-[1.1] tracking-[-1px] md:text-heading-lg";
const displayHeading =
  "max-w-4xl text-[2.75rem] leading-[1.05] tracking-[-1.1px] md:text-display-md";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      {/* The hero runs under the floating pill bar, so the bar sits on the aubergine field. */}
      <main id="main" className="-mt-[78px] md:-mt-[88px]">
        {/* Dark hero: aubergine, centred, the headline on two or three lines and one pill action below. */}
        <section aria-labelledby="hero-title" className={`bg-aubergine text-paper-white`}>
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 pb-28 pt-44 text-center md:px-8 md:pb-36 md:pt-52">
            <span className={`${badge}`}>MIT licensed · production boilerplate</span>
            <h1
              id="hero-title"
              className="max-w-5xl text-[3.25rem] leading-[1.05] tracking-[-1.3px] md:text-display-md"
            >
              Production structure before the first feature.
            </h1>
            <p className="max-w-2xl text-subheading">
              Parbe is an enterprise boilerplate: a Rust API, two Next.js apps, identity,
              organizations, roles, an audit log and the rules to run them.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={site.templateGenerator}
                target="_blank"
                rel="noopener noreferrer"
                className={button.hero}
              >
                Use the template
                <span className="sr-only">(opens on GitHub in a new tab)</span>
              </a>
              <Link href="/docs/getting-started/" className={button.buttercream}>
                Read the quickstart
              </Link>
              <Link href="/plan/" className={button.blush}>
                Plan a project
              </Link>
            </div>
          </div>
        </section>

        {/* Light hero: aubergine type on paper, with the mark in place of a letter. */}
        <section aria-labelledby="rules-title" className={`bg-paper-white`}>
          <div className={`${section} flex flex-col items-center gap-8 text-center`}>
            <h2
              id="rules-title"
              aria-label="Rules that hold from the first commit."
              className={`text-aubergine ${displayHeading}`}
            >
              Rules that h<MarkLetter />
              ld from the first commit.
            </h2>
            <p className="max-w-2xl text-subheading text-obsidian">
              Roles come from membership, every query is scoped to its organization, and every write
              is audited. The template states each rule and tests it.
            </p>
            <SeeMore href="/docs/architecture/">Read the architecture</SeeMore>
          </div>
        </section>

        <section aria-labelledby="included-title" className={`bg-bone`}>
          <div className={section}>
            <div className={sectionHead}>
              <div>
                <p className={eyebrow}>What the template includes</p>
                <h2
                  id="included-title"
                  className={`mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
                >
                  Everything a multi-user product needs before its first screen.
                </h2>
              </div>
              <SeeMore href="/docs/" className="shrink-0 self-start md:self-auto">
                Browse the docs
              </SeeMore>
            </div>
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <li
                  key={item.title}
                  className={`flex flex-col gap-4 transition-colors duration-150 hover:border-periwinkle ${card}`}
                >
                  <span className={iconChip} aria-hidden="true">
                    <item.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-2 text-heading text-aubergine">{item.title}</h3>
                  <p className="text-body font-normal text-obsidian">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dusk panel: the tonal bridge between the light and dark modes. The text sits beside a sketch of the
            document the planner writes, with the section headings it really uses. */}
        <section aria-labelledby="plan-title" className={`bg-dusk text-paper-white`}>
          <div className={`${section} grid items-center gap-16 lg:grid-cols-2`}>
            <div className="flex flex-col items-start gap-8">
              <p className="text-caption">Plan mode</p>
              <h2 id="plan-title" className={`max-w-3xl ${sectionHeading}`}>
                Know what to build before you build it.
              </h2>
              <p className="max-w-2xl text-subheading">
                Answer a few questions about the product. The planner writes a requirements document
                you keep in your new repository, or hand to a coding agent. Nothing leaves the
                browser until you do.
              </p>
              <Link href="/plan/" className={`${button.hero}`}>
                Open the planner
              </Link>
            </div>
            <PlanSketch />
          </div>
        </section>

        <section aria-labelledby="extensions-title" className={`bg-bone`}>
          <div className={section}>
            <div className={sectionHead}>
              <div>
                <p className={eyebrow}>Extensions</p>
                <h2
                  id="extensions-title"
                  className={`mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
                >
                  The capabilities most platforms add next.
                </h2>
                <p className="mt-6 max-w-2xl text-subheading text-obsidian">
                  The template does not ship these. Each guide names the extension point in the
                  code, the options, and the rules that keep organization data safe.
                </p>
              </div>
              <SeeMore href="/docs/extensions/" className="shrink-0 self-start md:self-auto">
                Browse the extensions
              </SeeMore>
            </div>
          </div>
        </section>

        <section aria-labelledby="start-title" className={`bg-aubergine text-paper-white`}>
          <div className={`${section} flex flex-col items-center gap-10 text-center`}>
            <h2
              id="start-title"
              aria-label="Start from the template."
              className={`${displayHeading}`}
            >
              Start fr
              <MarkLetter tone="dark" />m the template.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={site.templateGenerator}
                target="_blank"
                rel="noopener noreferrer"
                className={button.hero}
              >
                Use the template
                <span className="sr-only">(opens on GitHub in a new tab)</span>
              </a>
              <SeeMore href={site.templateRepository}>Read the source</SeeMore>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

// A sketch of the planner's output: a sheet of paper with the document's real section headings and grey lines
// for the text. It is an illustration, so it is hidden from assistive technology.
const planHeadings = [
  "Summary",
  "Users, roles and sign-up",
  "Features",
  "Data",
  "Compliance and security",
] as const;

function PlanSketch() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-card bg-periwinkle" />
      <div className="relative flex flex-col gap-5 rounded-card bg-paper-white p-8 text-obsidian md:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-caption text-dusk">
            project-requirements-field-service.md
          </span>
          <span className="rounded-pill bg-mint-signal px-3 py-1 text-caption text-obsidian">
            Ready
          </span>
        </div>
        <p className="text-heading-sm text-aubergine"># Field Service: project requirements</p>
        {planHeadings.map((heading, index) => (
          <div key={heading} className="flex flex-col gap-2">
            <p className="text-body-sm text-aubergine">## {heading}</p>
            <span className="h-2 rounded-pill bg-ash" style={{ width: `${92 - index * 9}%` }} />
            <span className="h-2 rounded-pill bg-ash" style={{ width: `${64 + index * 6}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}
