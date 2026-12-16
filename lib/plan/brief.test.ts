import assert from "node:assert/strict";
import { test } from "node:test";

import { absoluteUrl } from "../site.ts";
import {
  BRIEF_LINK_LIMIT,
  BRIEF_PATH,
  briefLinkIsLong,
  briefParameters,
  briefUrl,
  cleanText,
  normalizePlan,
  planFromSearch,
  planToSearch,
} from "./brief.ts";
import { buildFeatures, buildRequirements, EMPTY_PLAN, type PlanInput } from "./requirements.ts";

const full: PlanInput = {
  projectName: "Acme Invoices",
  summary: "A portal where suppliers send invoices and finance teams approve them.",
  productKind: "marketplace",
  audience: "Suppliers and finance teams",
  signUp: "open",
  additionalRoles: "Approver",
  features: buildFeatures()
    .slice(0, 3)
    .map((feature) => feature.id),
  mobileStack: "nitro-ui",
  records: "Invoice\nPayment",
  integrations: "Accounting export",
  compliance: ["gdpr", "soc2"],
  hosting: "container",
  scale: "medium",
  stage: "beta",
  notes: "Keep the first release small.",
};

test("a full plan survives the trip into a link and back", () => {
  const search = planToSearch(full);
  const read = planFromSearch(search);
  assert.deepEqual(read.plan, full);
  assert.deepEqual(read.ignored, []);
});

test("an empty plan makes no query string, and no answers make the planner's defaults", () => {
  assert.equal(planToSearch(EMPTY_PLAN), "");
  assert.deepEqual(planFromSearch("").plan, EMPTY_PLAN);
  assert.equal(briefUrl(EMPTY_PLAN), absoluteUrl(BRIEF_PATH));
});

test("the link holds only the answers that differ from the defaults", () => {
  const search = planToSearch({ ...EMPTY_PLAN, projectName: "Acme", hosting: "container" });
  assert.equal(search, "name=Acme&hosting=container");
});

test("an unknown value falls back to the default and is reported, once per parameter", () => {
  const read = planFromSearch(
    "name=Acme&kind=nonsense&features=mobile,bogus,mobile&signup=open&extra=1",
  );
  assert.equal(read.plan.projectName, "Acme");
  assert.equal(read.plan.productKind, EMPTY_PLAN.productKind);
  assert.deepEqual(read.plan.features, ["mobile"]);
  assert.equal(read.plan.signUp, "open");
  assert.deepEqual(read.ignored.toSorted(), ["extra", "features=bogus", "kind=nonsense"]);
});

test("a list keeps its valid values and reports the one it dropped", () => {
  const read = planFromSearch("compliance=gdpr,bogus");
  assert.deepEqual(read.plan.compliance, ["gdpr"]);
  assert.deepEqual(read.ignored, ["compliance=bogus"]);
});

test("joiners and direction marks that shape real text are kept", () => {
  const technologist = "\u{1F469}\u200D\u{1F4BB}";
  assert.equal(cleanText(technologist), technologist);
  assert.equal(cleanText("\u0633\u200C\u0644"), "\u0633\u200C\u0644");
  assert.equal(cleanText("a\u200Eb"), "a\u200Eb");
});

test("bidi overrides and zero-width spaces are removed", () => {
  assert.equal(cleanText("a\u202Eb\u200Bc"), "abc");
});

test("the link is validated on the plan it carries, so hidden characters cannot pass a length check", () => {
  const plan = {
    ...EMPTY_PLAN,
    projectName: "a\u200B",
    summary: `${"x".repeat(19)}\u200B`,
  };
  assert.equal(buildRequirements(plan).issues.length, 0);
  const carried = buildRequirements(normalizePlan(plan)).issues.map((issue) => issue.field);
  assert.deepEqual(carried.toSorted(), ["projectName", "summary"]);
});

test("hidden characters are removed and line breaks are kept", () => {
  const read = planFromSearch(`name=Ac%E2%80%8Bme&notes=${encodeURIComponent("one\r\ntwo‮three")}`);
  assert.equal(read.plan.projectName, "Acme");
  assert.equal(read.plan.notes, "one\ntwothree");
});

test("names and summaries are cut to the planner's limits, by character and not by code unit", () => {
  assert.equal(cleanText("x".repeat(70), 60).length, 60);
  assert.equal(Array.from(cleanText("😀".repeat(1005), 1000)).length, 1000);
});

test("the agent page's parameter list covers every field of the plan", () => {
  const parameters = briefParameters();
  assert.equal(parameters.length, Object.keys(EMPTY_PLAN).length);
  assert.equal(new Set(parameters.map((parameter) => parameter.name)).size, parameters.length);
  const kind = parameters.find((parameter) => parameter.name === "kind");
  assert.equal(kind?.defaultValue, "saas");
  assert.ok(kind?.values?.some((value) => value.value === "marketplace"));
  assert.equal(parameters.find((parameter) => parameter.name === "name")?.max, 60);
});

test("the link points at the agent page, and carries the answers after it", () => {
  const url = briefUrl({ ...EMPTY_PLAN, projectName: "Acme" });
  assert.equal(url, `${absoluteUrl(BRIEF_PATH)}?name=Acme`);
  assert.ok(url.startsWith("https://divineniiquaye.github.io/"));
});

test("a link longer than the bound is flagged, and one at the bound is not", () => {
  assert.equal(briefLinkIsLong("x".repeat(BRIEF_LINK_LIMIT)), false);
  assert.equal(briefLinkIsLong("x".repeat(BRIEF_LINK_LIMIT + 1)), true);
});

test("a plan with every feature and the longest summary stays within the bound", () => {
  const largest: PlanInput = {
    ...full,
    summary: "a".repeat(1000),
    features: buildFeatures().map((feature) => feature.id),
  };
  assert.equal(briefLinkIsLong(briefUrl(largest)), false);
});
