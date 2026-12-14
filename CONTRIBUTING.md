# Contributing

Thank you for working on the Parbe site. The rules are in [AGENTS.md](AGENTS.md), the visual rules are in
[DESIGN.md](DESIGN.md), and the setup steps are in [README.md](README.md).

## Workflow

1. Start from the latest `main` on a branch named for its change, such as `docs/email-guide` or `feat/planner-review`.
2. Run `mise run install` once, then make the change in small commits. Each commit should pass `mise run check`.
3. Run `mise run test` after any change to the planner, and `mise run build` after any change to routing, configuration or docs
   that link between pages.
4. Open a pull request against `main`. Open it as a draft while it is not ready.
5. A merge needs passing CI on the head commit and a review.

## Commits and pull requests

- Use Conventional Commits for commit messages and pull request titles, such as `docs(extensions): add the SMS guide`.
- Keep each pull request to one concern.
- A change to any claim about the Parbe template links the template change, or says that the template is unchanged.
- A visual change updates DESIGN.md in the same pull request. A departure from it needs a reason in the description.

## Tooling notes

- The lint configuration is the template's, with the `react-perf` plugin removed. The plugin flagged patterns that have no
  measurable cost on a static site, and the check runs with warnings treated as errors.
- Dependency versions are pinned exactly in `package.json`. Update them through Dependabot or in a pull request of their own.
