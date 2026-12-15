import { Check } from "lucide-react";

// The hero's picture: the template's layout and three of the rules it enforces, drawn as a window on the
// aubergine field. Every path here exists in the template repository. Decorative chrome is hidden from
// assistive technology; the tree and the rules are real content.

const tree = [
  { depth: 0, name: "backend/crates/", note: "" },
  { depth: 1, name: "api/", note: "server, logging, rate limit" },
  { depth: 1, name: "domain/", note: "errors, validation, paging" },
  { depth: 1, name: "parbe/", note: "routes, services, audit, migrations" },
  { depth: 0, name: "frontend/apps/", note: "" },
  { depth: 1, name: "web/", note: "public site" },
  { depth: 1, name: "admin/", note: "workspace" },
  { depth: 0, name: "frontend/packages/", note: "" },
  { depth: 1, name: "ui/ brand/ auth/ validation/", note: "" },
] as const;

const rules = [
  "Roles come from the membership",
  "Every scoped query filters by org_id",
  "One audit row per write",
] as const;

export function RepoWindow({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`w-full max-w-4xl overflow-hidden rounded-card border border-paper-white/15 bg-paper-white/5 text-left ${className}`}
    >
      <div
        className="flex items-center gap-2 border-b border-paper-white/15 px-5 py-3"
        aria-hidden="true"
      >
        <span className="size-3 rounded-pill bg-blush-mist" />
        <span className="size-3 rounded-pill bg-buttercream" />
        <span className="size-3 rounded-pill bg-periwinkle" />
        <span className="ml-3 font-mono text-caption text-paper-white/80">parbe</span>
      </div>
      <div className="grid md:grid-cols-[1.4fr_1fr]">
        <ul
          className="flex flex-col gap-1.5 p-6 font-mono text-caption md:p-8"
          aria-label="Repository layout"
        >
          {tree.map((row) => (
            <li
              key={`${row.depth}-${row.name}`}
              className="flex flex-wrap items-baseline gap-x-3"
              style={{ paddingLeft: `${row.depth * 1.25}rem` }}
            >
              <span className={row.depth === 0 ? "text-ghost-lavender" : "text-paper-white"}>
                {row.name}
              </span>
              {row.note ? <span className="text-paper-white/70">{row.note}</span> : null}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4 border-t border-paper-white/15 p-6 md:border-l md:border-t-0 md:p-8">
          <figcaption className="text-caption text-paper-white/80">Rules the tests hold</figcaption>
          <ul className="flex flex-col gap-3">
            {rules.map((rule) => (
              <li key={rule} className="flex items-start gap-3 text-body-sm text-paper-white">
                <span
                  className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-pill bg-mint-signal text-obsidian"
                  aria-hidden="true"
                >
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
