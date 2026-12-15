import {
  Activity,
  ArrowUpRight,
  Building2,
  CreditCard,
  FileDown,
  KeyRound,
  Languages,
  Mail,
  MailPlus,
  MessageSquare,
  ScrollText,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Upload,
  Webhook,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import { MarkLetter } from "@/components/mark-letter";
import { RepoWindow } from "@/components/repo-window";
import { SeeMore } from "@/components/see-more";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { badge, button, card, eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

// The page uses the three hero modes in DESIGN.md: the dark hero, a light hero with the mark in its headline,
// and the dusk panel as the tonal bridge. Light and aubergine sections alternate between them. Every surface is a
// flat colour. Motion (DESIGN.md "Motion"): the hero enters on load; cards and lists reveal as they scroll in.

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
  { href: "/docs/extensions/email/", label: "Email", icon: Mail },
  { href: "/docs/extensions/sms/", label: "SMS", icon: MessageSquare },
  { href: "/docs/extensions/uploads/", label: "File uploads", icon: Upload },
  { href: "/docs/extensions/ai/", label: "AI", icon: Sparkles },
  { href: "/docs/extensions/payments/", label: "Payments", icon: CreditCard },
  { href: "/docs/extensions/webhooks-and-jobs/", label: "Webhooks and jobs", icon: Webhook },
  { href: "/docs/extensions/sso-and-scim/", label: "SSO and SCIM", icon: ShieldCheck },
  {
    href: "/docs/extensions/audit-and-compliance/",
    label: "Audit export and data rights",
    icon: FileDown,
  },
  { href: "/docs/extensions/search-and-data/", label: "Search and vectors", icon: Search },
  {
    href: "/docs/extensions/observability-and-limits/",
    label: "Observability and limits",
    icon: Activity,
  },
  {
    href: "/docs/extensions/localization-and-flags/",
    label: "Languages and flags",
    icon: Languages,
  },
] as const;

const section = "mx-auto max-w-[1200px] px-6 py-24 md:px-8 md:py-32";
// A band is a page in the stack: it overlaps the band before it and rolls away as it leaves (DESIGN.md "Motion").
const page = "page";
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
      <main id="main" className="-mt-[78px] bg-obsidian md:-mt-[88px]">
        {/* Dark hero: aubergine, centred, the headline on two or three lines and one pill action below. */}
        <section aria-labelledby="hero-title" className={`${page} bg-aubergine text-paper-white`}>
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 pb-32 pt-44 text-center md:px-8 md:pb-40 md:pt-52">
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
            <div className="enter delay-2 flex flex-wrap items-center justify-center gap-3">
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
            <RepoWindow className="enter delay-3 mt-6" />
          </div>
        </section>

        {/* Light hero: aubergine type on paper, with the mark in place of a letter. */}
        <section aria-labelledby="rules-title" className={`${page} bg-paper-white`}>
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

        <section aria-labelledby="included-title" className={`${page} bg-bone`}>
          <div className={section}>
            <div className={sectionHead}>
              <div>
                <p className={eyebrow}>What the template includes</p>
                <h2
                  id="included-title"
                  className={`reveal mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
                >
                  Everything a multi-user product needs before its first screen.
                </h2>
              </div>
              <SeeMore href="/docs/" className="reveal shrink-0 self-start md:self-auto">
                Browse the docs
              </SeeMore>
            </div>
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <li
                  key={item.title}
                  className={`reveal flex flex-col gap-4 transition-colors duration-150 hover:border-periwinkle ${card}`}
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

        <section aria-labelledby="steps-title" className={`${page} bg-paper-white`}>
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
                  <span className="inline-flex size-12 items-center justify-center rounded-pill bg-aubergine text-subheading text-paper-white">
                    {index + 1}
                  </span>
                  <h3 className="text-heading text-aubergine">{step.title}</h3>
                  <p className="text-body font-normal text-obsidian">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Dusk panel: the tonal bridge between the light and dark modes. The text sits beside a sketch of the
            document the planner writes, with the section headings it really uses. */}
        <section aria-labelledby="plan-title" className={`${page} bg-dusk text-paper-white`}>
          <div className={`${section} grid items-center gap-16 lg:grid-cols-2`}>
            <div className="flex flex-col items-start gap-8">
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
            <PlanSketch />
          </div>
        </section>

        <section aria-labelledby="extensions-title" className={`${page} bg-bone`}>
          <div className={section}>
            <div className={sectionHead}>
              <div>
                <p className={eyebrow}>Extensions</p>
                <h2
                  id="extensions-title"
                  className={`reveal mt-4 max-w-3xl text-aubergine ${sectionHeading}`}
                >
                  The capabilities most platforms add next.
                </h2>
                <p className="reveal mt-6 max-w-2xl text-subheading text-obsidian">
                  The template does not ship these. Each guide names the extension point in the
                  code, the options, and the rules that keep organization data safe.
                </p>
              </div>
              <SeeMore href="/docs/extensions/" className="reveal shrink-0 self-start md:self-auto">
                Browse the extensions
              </SeeMore>
            </div>
            <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {extensions.map((item) => (
                <li key={item.href} className="reveal">
                  <Link
                    href={item.href}
                    className="group flex min-h-11 items-center gap-4 rounded-card border border-ash bg-paper-white p-4 text-body text-aubergine no-underline transition-colors duration-150 hover:border-periwinkle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
                  >
                    <span className={iconChip} aria-hidden="true">
                      <item.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <ArrowUpRight
                      className="size-4 text-fog transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aubergine"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="start-title" className={`${page} bg-aubergine text-paper-white`}>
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
    <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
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
