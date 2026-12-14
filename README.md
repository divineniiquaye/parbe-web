# Parbe web

The marketing site and documentation for [Parbe](https://github.com/divineniiquaye/parbe), an enterprise boilerplate for
production platforms. The site is live at <https://divineniiquaye.github.io/parbe-web/>.

It has three parts:

- **Home** (`/`): what the template includes, how it works, and where to go next.
- **Plan** (`/plan/`): a questionnaire that writes a requirements document for a project built on the template. Answers
  stay in the browser; the document is downloaded or copied, never sent.
- **Docs** (`/docs/`): the template's documentation, written as MDX in `content/docs`. The extension guides in
  `content/docs/extensions` cover what the template does not include yet.

## Stack

- [Next.js](https://nextjs.org) with the static export (`output: "export"`), deployed as plain files.
- [Fumadocs](https://fumadocs.dev) for the docs pages, navigation and static search.
- [Tailwind CSS](https://tailwindcss.com) for styling. The tokens are in `app/global.css`.
- TypeScript, oxlint and oxfmt, with the toolchain pinned by mise (`mise.toml`).

## Local development

```sh
mise trust
mise install
mise run install   # frozen pnpm install
mise run dev       # http://localhost:3000
```

| Task | Runs |
| --- | --- |
| `mise run check` | Typecheck, lint and format check |
| `mise run test` | Unit tests of the requirements planner |
| `mise run build` | The static site, in `out/` |
| `mise run fmt` | Formats the sources in place |

## Layout

| Path | Holds |
| --- | --- |
| `app/` | Routes: the home page, the planner, the docs and the search index |
| `components/` | Shared components and the planner's form |
| `content/docs/` | The documentation pages and their navigation (`meta.json`) |
| `lib/plan/` | The planner: a pure function from answers to a Markdown document, with tests |
| `lib/site.ts` | Public constants: the site's origin, its repositories and the base path helpers |
| `lib/source.ts` | The documentation source for Fumadocs |
| `public/` | Static files copied as they are. `.nojekyll` stops GitHub Pages from ignoring folders that start with an underscore |

## Editing the documentation

1. Add an MDX file under `content/docs`, with `title` and `description` in its frontmatter. Quote the description if it contains a colon.
2. Add its name to the `pages` array in the `meta.json` of its folder, so it appears in the navigation.
3. Link to other pages with root-relative paths, such as `/docs/extensions/email/`. `next/link` adds the base path for you.
4. Keep every claim about the template accurate. The template repository is the source of truth.

## Deployment

`.github/workflows/pages.yml` builds the site on every push to `main` and publishes `out/` to GitHub Pages. The workflow reads
the base path from `actions/configure-pages`, so the site works as a project page at `/parbe-web/`.

The repository's Pages source must be set to **GitHub Actions**. Set it once in the repository settings, or with
`gh api -X POST repos/divineniiquaye/parbe-web/pages -f build_type=workflow`.

The base path comes from `actions/configure-pages`, not from a value in the repository. To serve the site from a custom domain,
add the domain in the Pages settings, then check the `base_path` the build reports in its log. The workflow needs no other change.

## Design

[DESIGN.md](DESIGN.md) holds the visual rules, the colour contrast that was measured, and the places where the site departs from
the style reference it started from.

## Notes on the tooling

- The lint configuration is the one from the Parbe template, with the `react-perf` plugin removed. See [CONTRIBUTING.md](CONTRIBUTING.md).
- Search uses a static index generated at build time. It works without a server, and it covers the documentation pages only.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

## Licence

MIT. See [LICENSE](LICENSE). Related repositories: [parbe](https://github.com/divineniiquaye/parbe) (the template) and
[parbe-skills](https://github.com/divineniiquaye/parbe-skills).
