import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { button, tag } from "@/components/ui";
import { site } from "@/lib/site";

// Light and dark sections alternate, as DESIGN.md describes. Every section is a flat colour.
// Motion (DESIGN.md "Motion"): the hero enters on load; cards and lists reveal as they scroll into view.

const capabilities = [
  {
    title: "Identity",
    body: "Email one-time codes through Better Auth. Sessions and signed access tokens stay on the server, and the browser never calls the API directly.",
  },
  {
    title: "Organizations and roles",
    body: "Owner, admin and member roles, read from the membership in the organization and never from a token. Every organization-scoped query filters by org_id.",
  },
  {
    title: "Invitations",
    body: "Invitations match a verified email address. The template records them, and you choose how the invitation reaches the person.",
  },
  {
    title: "Audit log",
    body: "One audit row per write, written in the same transaction as the write. Sensitive values are redacted before anything is stored.",
  },
  {
    title: "Rust API",
    body: "Axum, SQLx and PostgreSQL 17, with one error envelope, a request id on every response and an access log that never records secrets.",
  },
  {
    title: "Operations",
    body: "mise tasks, CI, git hooks, migrations that run apart from API startup, and deployment notes for each deployable part.",
  },
] as const;

const steps = [
  {
    title: "Create a repository from the template",
    body: "Use the template on GitHub, then follow the first run in the setup guide.",
  },
  {
    title: "Plan what you are building",
    body: "The planner turns your answers into a requirements document that names what the template covers and what remains to build.",
  },
  {
    title: "Add features the same way",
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

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="hero-title" className="bg-aubergine text-paper-white">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 py-28 text-center md:px-8 md:py-36">
            <span className="enter rounded-pill bg-mint-signal px-4 py-2 text-caption text-obsidian">
              MIT licensed · production boilerplate
            </span>
            <h1
              id="hero-title"
              className="enter delay-1 max-w-5xl text-[3.25rem] leading-[1.02] md:text-display"
            >
              Production structure before the first feature.
            </h1>
            <p className="enter delay-1 max-w-2xl text-subheading">
              Parbe is an enterprise boilerplate: a Rust API, two Next.js apps, identity,
              organizations, roles, an audit log and the rules to run them. It is neutral enough for
              any kind of product.
            </p>
            <div className="enter delay-2 flex flex-wrap items-center justify-center gap-3">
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
              <Link href="/docs/getting-started/" className={button.buttercream}>
                Read the setup guide
              </Link>
              <Link href="/plan/" className={button.blush}>
                Plan a project
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="included-title" className="bg-bone">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-8">
            <p className="text-caption text-obsidian">What the template includes</p>
            <h2
              id="included-title"
              className="reveal mt-4 max-w-3xl text-[2.5rem] leading-[1.1] text-aubergine md:text-heading-lg"
            >
              Everything a multi-user product needs before its first screen.
            </h2>
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <li
                  key={item.title}
                  className="reveal flex flex-col gap-4 rounded-card border border-ash bg-paper-white p-6 md:p-12"
                >
                  <h3 className="text-heading-sm text-aubergine">{item.title}</h3>
                  <p className="text-body-sm text-obsidian">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="bg-paper-white">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-8">
            <p className="text-caption text-obsidian">How it works</p>
            <h2
              id="steps-title"
              className="reveal mt-4 max-w-3xl text-[2.5rem] leading-[1.1] text-aubergine md:text-heading-lg"
            >
              From template to first feature in three steps.
            </h2>
            <ol className="mt-16 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="reveal flex flex-col gap-4 rounded-card border border-ash bg-bone p-6 md:p-12"
                >
                  <span className="text-caption text-obsidian">Step {index + 1}</span>
                  <h3 className="text-heading-sm text-aubergine">{step.title}</h3>
                  <p className="text-body-sm text-obsidian">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="extensions-title" className="bg-bone">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-8">
            <p className="text-caption text-obsidian">Extensions</p>
            <h2
              id="extensions-title"
              className="reveal mt-4 max-w-3xl text-[2.5rem] leading-[1.1] text-aubergine md:text-heading-lg"
            >
              The capabilities most platforms add next.
            </h2>
            <p className="reveal mt-6 max-w-2xl text-subheading text-obsidian">
              The template does not ship these. Each guide names the extension point in the code,
              the options, and the rules that keep organization data safe.
            </p>
            <ul className="mt-12 flex flex-wrap gap-3">
              {extensions.map((item) => (
                <li key={item.href} className="reveal">
                  <Link href={item.href} className={tag}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="plan-title" className="bg-aubergine text-paper-white">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24 md:px-8">
            <h2
              id="plan-title"
              className="reveal max-w-3xl text-[2.5rem] leading-[1.1] md:text-heading-lg"
            >
              Know what to build before you build it.
            </h2>
            <p className="reveal max-w-2xl text-subheading">
              Answer a few questions about the product. The planner writes a requirements document
              you can keep in your new repository.
            </p>
            <div className="reveal flex flex-wrap gap-3">
              <Link href="/plan/" className={button.primary}>
                Open the planner
              </Link>
              <Link href="/docs/extensions/" className={button.buttercream}>
                Browse the extensions
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
