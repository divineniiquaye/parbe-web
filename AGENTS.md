# AGENTS.md

Guidance for anyone working in this repository, human or automated. It names no coding tool or review tool:
use whatever you prefer, as long as the rules below hold. Read it before changing anything.

## 1. Read first

1. This file.
2. [README.md](README.md): what the site is, how it is laid out, and how it is built and deployed.
3. [DESIGN.md](DESIGN.md): the visual rules. Read it before any change to how a page looks or behaves.
4. [CONTRIBUTING.md](CONTRIBUTING.md): branches, commits and pull requests.

Read only the code your change touches. Do not rewrite unrelated code to make a change look tidier.

## 2. What this repository is

- A **static** site: Next.js exports plain HTML, CSS and JavaScript to `out/`, which GitHub Pages serves.
- The marketing pages, the requirements planner at `/plan/`, and the documentation at `/docs/`, whose pages are MDX in `content/docs`.
- The documentation describes the Parbe template in [divineniiquaye/parbe](https://github.com/divineniiquaye/parbe). That repository is the source of truth for every claim about the template.

## 3. Rules

1. **No server code.** Route handlers are allowed only when they are static, with `export const dynamic = "force-static"`
   or the equivalent, as the search index is. Nothing may depend on a request, a cookie, a database or a secret at runtime.
2. **No secrets.** Nothing in this repository holds a key, token or password. `lib/site.ts` is public by design.
   Never commit a `.env*` file, and never print a secret.
3. **Base path.** Every internal link and every URL the code builds must work under a project page. Use `next/link`
   for internal links, and `withBasePath` or `absoluteUrl` from `lib/site.ts` for any URL built by hand.
4. **Claims about the template must be true.** Before you write that the template has a feature, read the code in
   the template repository that proves it. When the template changes, update the docs in the same change or in a
   pull request that links to the template change.
5. **The planner stays pure.** `lib/plan/requirements.ts` takes answers and a date and returns a document. It makes no
   network call, keeps no storage and reads no clock except through its `today` argument. Every rule has a test in
   `lib/plan/requirements.test.ts`.
6. **Design tokens, not literals.** Colours, sizes and radii come from the tokens in `app/global.css`. Do not hard-code
   a colour in a component. A new token needs a row in DESIGN.md.
7. **Contrast is checked.** A text colour pair must meet WCAG AA contrast. DESIGN.md lists the pairs that were measured,
   and the pairs that fail and must not be used.
8. **No tracking or third-party scripts** without a decision recorded in DESIGN.md or the README.
9. **Lint and format.** Code passes `pnpm lint` and `pnpm format`. The lint rules are the template's, without the
   `react-perf` plugin; see the README.
10. **Comments explain why, not what.** Add a comment only when the code cannot say it: a reason, a constraint,
    a consequence that is easy to miss, or a link to a rule. Do not restate what the code does, narrate a change
    ("added", "now", "fixed"), leave code commented out, or write a doc comment that repeats a name. When code
    changes, update or remove the comments it makes wrong.

## 4. Things you must not do

- Commit a secret, or a `.env*` file.
- Push to `main` directly, or bypass the checks.
- Add a runtime dependency on a server, a database or a queue.
- Remove a documented limitation of the template from the docs without checking that the template now has the feature.
- Rewrite published history on a shared branch.

## 5. Commands

Run these through `mise run`, so the pinned toolchains are used.

| Task | When |
| --- | --- |
| `mise run install` | Once per checkout, and after a dependency change |
| `mise run dev` | Run the site at http://localhost:3000 |
| `mise run check` | Before every commit: typecheck, lint and format |
| `mise run test` | After any change to the planner |
| `mise run build` | Before a change to routing, configuration or export |
| `mise run fmt` | Format the sources in place |
