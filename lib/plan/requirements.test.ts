import assert from "node:assert/strict";
import { test } from "node:test";

import { absoluteUrl, site } from "../site.ts";
import {
  buildFeatures,
  buildRequirements,
  EMPTY_PLAN,
  planFileName,
  type PlanInput,
  validatePlan,
} from "./requirements.ts";

const COMPLETE: PlanInput = {
  ...EMPTY_PLAN,
  projectName: "Field Service",
  summary: "A scheduling tool for crews who install and repair equipment at customer sites.",
  audience: "Dispatchers and field crews at service companies",
  records: "Job\nVisit\nTechnician",
  integrations: "Payment processor\nMaps API",
  compliance: ["gdpr"],
  features: ["payments", "email"],
};

test("a plan without a name or a summary is refused", () => {
  const issues = validatePlan({ ...EMPTY_PLAN });
  assert.deepEqual(
    issues.map((issue) => issue.field),
    ["projectName", "summary"],
  );
});

test("a short summary is refused and a complete plan passes", () => {
  assert.equal(validatePlan({ ...COMPLETE, summary: "Too short." }).length, 1);
  assert.deepEqual(validatePlan(COMPLETE), []);
});

test("the template features are always listed as included", () => {
  const { markdown } = buildRequirements(COMPLETE);
  assert.match(markdown, /Included by the Parbe template:/);
  assert.match(markdown, /Owner, admin and member roles\. Roles come from the membership/);
});

test("requested features are listed with a guide link", () => {
  const { markdown } = buildRequirements(COMPLETE);
  assert.match(markdown, /Requested beyond the template:/);
  assert.ok(
    markdown.includes(`Guide: ${absoluteUrl("/docs/extensions/payments/")}`),
    "payments guide link is missing",
  );
  assert.ok(markdown.includes(`Guide: ${absoluteUrl("/docs/extensions/email/")}`));
});

test("an unselected build feature is not listed as requested", () => {
  const { markdown } = buildRequirements({ ...COMPLETE, features: [] });
  assert.match(markdown, /Requested beyond the template:\n\n- None selected\./);
});

test("records become bullets with the organization-scope rule", () => {
  const { markdown } = buildRequirements(COMPLETE);
  assert.match(markdown, /- Job\n- Visit\n- Technician/);
  assert.match(markdown, /carries `org_id`/);
});

test("the planner reports the template's next steps with the template link", () => {
  const { markdown } = buildRequirements(COMPLETE);
  assert.ok(markdown.includes(site.templateGenerator));
});

test("a GitHub Pages host is flagged because the API cannot run there", () => {
  const { warnings, markdown } = buildRequirements({ ...COMPLETE, hosting: "github-pages" });
  assert.equal(warnings.length, 1);
  assert.match(markdown, /GitHub Pages serves static files only/);
});

test("an unanswered compliance question is a warning and an open question", () => {
  const { warnings, markdown } = buildRequirements({ ...COMPLETE, compliance: [] });
  assert.ok(warnings.some((warning) => warning.startsWith("Compliance is not answered")));
  assert.match(markdown, /Does the product store personal or payment data\?/);
});

test("choosing none identifies no compliance framework and raises no warning", () => {
  const { warnings, markdown } = buildRequirements({ ...COMPLETE, compliance: ["none"] });
  assert.equal(warnings.length, 0);
  assert.match(markdown, /## Compliance and security\n\nNone identified yet\./);
});

test("missing records and integrations become open questions", () => {
  const { markdown } = buildRequirements({ ...COMPLETE, records: "", integrations: "" });
  assert.match(markdown, /Which records does the product store\?/);
  assert.match(markdown, /Which external services will it call\?/);
});

test("the same answers and date give the same document", () => {
  const first = buildRequirements(COMPLETE, { today: "2026-12-15" }).markdown;
  const second = buildRequirements(COMPLETE, { today: "2026-12-15" }).markdown;
  assert.equal(first, second);
  assert.match(first, /Planned on 2026-12-15 with the Parbe planner\./);
});

test("every build feature in the catalogue has a guide", () => {
  for (const feature of buildFeatures()) {
    assert.ok(feature.guide?.startsWith("/docs/"), `${feature.id} has no guide`);
  }
});

test("the download file name is a slug of the project name", () => {
  assert.equal(planFileName("Acme Ops!"), "project-requirements-acme-ops.md");
  assert.equal(planFileName("   "), "project-requirements-project.md");
});

test("a mobile app adds its section, its plan link and the alpha warning", () => {
  const { markdown, warnings } = buildRequirements({ ...COMPLETE, features: ["mobile"] });
  assert.match(markdown, /## Mobile app/);
  assert.ok(markdown.includes(`Guide: ${absoluteUrl("/docs/extensions/mobile/")}`));
  assert.ok(markdown.includes(`Plan: ${absoluteUrl("/docs/extensions/mobile-plan/")}`));
  assert.ok(warnings.some((warning) => warning.includes("NitroUI")));
});

test("without a mobile app there is no mobile section or warning", () => {
  const { markdown, warnings } = buildRequirements(COMPLETE);
  assert.doesNotMatch(markdown, /## Mobile app/);
  assert.ok(!warnings.some((warning) => warning.includes("NitroUI")));
});
