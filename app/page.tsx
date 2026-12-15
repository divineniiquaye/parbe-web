import Link from "next/link";

import { MarkLetter } from "@/components/mark-letter";
import { SeeMore } from "@/components/see-more";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { badge, button, card, eyebrow, tag } from "@/components/ui";
import { site } from "@/lib/site";

// The page uses the three hero modes in DESIGN.md: the dark hero, a light hero with the mark in its headline,
// and the dusk panel as the tonal bridge. Light and aubergine sections alternate between them. Every surface is a
// flat colour. Motion (DESIGN.md "Motion"): the hero enters on load; cards and lists reveal as they scroll in.

const capabilities = [
  {
    title: "Identity",
    body: "Email and password sign-up with verified addresses, and one-time codes by email, through Better Auth. Tokens stay on the server; the browser never calls the API.",
  },
  {
    title: "Organizations and roles",
    body: "Owner, admin and member, read from the membership and never from a token. Every organization-scoped query filters by org_id.",
  },
  {
    title: "Invitations",
    body: "Invitations match a verified email address. The template records them, and you choose how they reach the person.",
  },
  {
    title: "Audit log",
    body: "One row per write, in the same transaction as the write. Sensitive values are redacted before anything is stored.",
  },
  {
    title: "Rust API",
    body: "Axum, SQLx and PostgreSQL 17, with one error envelope, a request id on every response and an access log that never records secrets.",
  },
  {
    title: "Operations",
    body: "mise tasks, CI, git hooks, migrations that run apart from startup, and deployment notes for each deployable part.",
  },
] as const;

const steps = [
  {
    title: "Create a repository",
    body: "Use the template on GitHub, then follow the quickstart for the first run on your machine.",
  },
  {
    title: "Plan what you build",
    body: "The planner turns your answers into a requirements document that names what the template covers and what remains.",
  },
  {
    title: "Add features one way",
    body: "Each feature starts with a migration, then a feature folder, then tests. The architecture guide shows the order.",
  },
] as const;

const extensions = [
  { href: "/docs/extensions/email/", label: "Email" },
  { href: "/docs/extensions/sms/", label: "SMS" },
  { href: "/docs/extensions/uploads/", label: "File uploads" },
  { href: "/docs/extensions/ai/", label: "AI" },
  { href: "/docs/extensions/payments/", label: "Payments" },
  { href: "/docs/extensions/webhooks-and-jobs/", label: "Webhooks and jobs" },
  { href: "/docs/extensions/sso-and-scim/", label: "SSO and SCIM" },
  { href: "/docs/extensions/audit-and-compliance/", label: "Audit export and data rights" },
  { href: "/docs/extensions/search-and-data/", label: "Search and vectors" },
  { href: "/docs/extensions/observability-and-limits/", label: "Observability and limits" },
  { href: "/docs/extensions/localization-and-flags/", label: "Languages and flags" },
] as const;

const section = "mx-auto max-w-[1200px] px-6 py-24 md:px-8 md:py-32";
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
        <section aria-labelledby="hero-title" className="bg-aubergine text-paper-white">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 pb-28 pt-44 text-center md:px-8 md:pb-36 md:pt-52">
            <span className={`enter ${badge}`}>MIT licensed · production boilerplate</span>
            <h1
              id="hero-title"
              className="enter delay-1 max-w-5xl text-[3.25rem] leading-[1.05] tracking-[-1.3px] md:text-display-md"
            >
              Production structure before the first feature.
            </h1>
            <p className="enter delay-1 max-w-2xl text-subheading">
              Parbe is an enterprise boilerplate: a Rust API, two Next.js apps, identity,
              organizations, roles, an audit log and the rules to run them.
            </p>
            <div className="enter delay-2 flex flex-col items-center gap-4">
              <a
                href={site.templateGenerator}
                target="_blank"
                rel="noopener noreferrer"
                className={button.hero}
              >
                Use the template
                <span className="sr-only">(opens on GitHub in a new tab)</span>
              </a>
              <div className="flex flex-wrap justify-center gap-2">
                <Link href="/docs/getting-started/" className={button.buttercream}>
                  Read the quickstart
                </Link>
                <Link href="/plan/" className={button.blush}>
                  Plan a project
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Light hero: aubergine type on paper, with the mark in place of a letter. */}
        <section aria-labelledby="rules-title" className="bg-paper-white">
          <div className={`${section} flex flex-col items-center gap-8 text-center`}>
            <h2
              id="rules-title"
              aria-label="Rules that hold from the first commit."
              className={`reveal text-aubergine ${displayHeading}`}
            >
              Rules that h<MarkLetter />
              ld from the first commit.
            </h2>
            <p className="reveal max-w-2xl text-subheading text-obsidian">
              Roles come from membership, every query is scoped to its organization, and every write
              is audited. The template states each rule and tests it.
            </p>
            <SeeMore href="/docs/architecture/" className="reveal">
              Read the architecture
            </SeeMore>
          </div>
        </section>

        <section aria-labelledby="included-title" className="bg-bone">
          <div className={section}>
            <p className={eyebrow}>What the template includes</p>
            <h2
              id="included-title"
              className={`reveal mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
            >
              Everything a multi-user product needs before its first screen.
            </h2>
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <li key={item.title} className={`reveal flex flex-col gap-4 ${card}`}>
                  <h3 className="text-heading text-aubergine">{item.title}</h3>
                  <p className="text-body font-normal text-obsidian">{item.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <SeeMore href="/docs/" className="reveal">
                Browse the docs
              </SeeMore>
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="bg-paper-white">
          <div className={section}>
            <p className={eyebrow}>How it works</p>
            <h2
              id="steps-title"
              className={`reveal mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
            >
              From template to first feature in three steps.
            </h2>
            <ol className="mt-16 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className={`reveal flex flex-col gap-4 ${card}`}>
                  <span className="inline-flex size-11 items-center justify-center rounded-pill bg-ghost-lavender text-body text-aubergine">
                    {index + 1}
                  </span>
                  <h3 className="text-heading text-aubergine">{step.title}</h3>
                  <p className="text-body font-normal text-obsidian">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Dusk panel: the tonal bridge between the light and dark modes, with one centred action. */}
        <section aria-labelledby="plan-title" className="bg-dusk text-paper-white">
          <div className={`${section} flex flex-col items-center gap-8 text-center`}>
            <p className="reveal text-caption">Plan mode</p>
            <h2 id="plan-title" className={`reveal max-w-3xl ${sectionHeading}`}>
              Know what to build before you build it.
            </h2>
            <p className="reveal max-w-2xl text-subheading">
              Answer a few questions about the product. The planner writes a requirements document
              you keep in your new repository. Nothing you type leaves the browser.
            </p>
            <Link href="/plan/" className={`reveal ${button.hero}`}>
              Open the planner
            </Link>
          </div>
        </section>

        <section aria-labelledby="extensions-title" className="bg-bone">
          <div className={section}>
            <p className={eyebrow}>Extensions</p>
            <h2
              id="extensions-title"
              className={`reveal mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
            >
              The capabilities most platforms add next.
            </h2>
            <p className="reveal mt-6 max-w-2xl text-subheading text-obsidian">
              The template does not ship these. Each guide names the extension point in the code,
              the options, and the rules that keep organization data safe.
            </p>
            <ul className="mt-12 flex flex-wrap gap-2">
              {extensions.map((item) => (
                <li key={item.href} className="reveal">
                  <Link href={item.href} className={tag}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <SeeMore href="/docs/extensions/" className="reveal">
                Browse the extensions
              </SeeMore>
            </div>
          </div>
        </section>

        <section aria-labelledby="start-title" className="bg-aubergine text-paper-white">
          <div className={`${section} flex flex-col items-center gap-10 text-center`}>
            <h2
              id="start-title"
              aria-label="Start from the template."
              className={`reveal ${displayHeading}`}
            >
              Start fr
              <MarkLetter tone="dark" />m the template.
            </h2>
            <div className="reveal flex flex-wrap items-center justify-center gap-2">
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
