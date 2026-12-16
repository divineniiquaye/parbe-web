// A plan in a link. The planner's answers travel in the query string of the agent page, so the link is
// the whole plan: nothing is stored, and the page rebuilds the requirements document from the address.
// Parameter names are short because people paste these links into prompts.

import { absoluteUrl } from "../site.ts";
import {
  buildFeatures,
  COMPLIANCE,
  EMPTY_PLAN,
  HOSTING,
  MOBILE_STACKS,
  NAME_LIMITS,
  type PlanInput,
  PRODUCT_KINDS,
  SCALE,
  SIGN_UP,
  STAGES,
  SUMMARY_LIMITS,
} from "./requirements.ts";

export const BRIEF_PATH = "/plan/agent/";

// Some apps and proxies cut long links short. This is our own bound, not a limit any platform documents.
export const BRIEF_LINK_LIMIT = 8000;

// Characters a reader cannot see that a model still reads: controls, zero-width spaces, invisible
// operators, bidi overrides and isolates (which reorder what is shown), and tag characters. Joiners
// (U+200C, U+200D) and direction marks (U+200E, U+200F, U+061C) stay, because they shape real text.
// Line breaks are kept; carriage returns are normalised first. The pattern is a string so the
// formatter leaves its escapes alone.
const HIDDEN = new RegExp(
  // oxlint-disable-next-line no-control-regex
  "[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F-\\u009F\\u00AD\\u180E\\u200B\\u202A-\\u202E\\u2060-\\u206F\\uFEFF\\u{E0000}-\\u{E007F}]",
  "gu",
);

/** Free text as a reader sees it: no hidden characters, one kind of line break, at most `max` characters. */
export function cleanText(raw: string, max = Number.POSITIVE_INFINITY): string {
  const visible = raw.replace(/\r\n?/g, "\n").replace(HIDDEN, "").trim();
  const characters = Array.from(visible);
  return characters.length > max ? characters.slice(0, max).join("") : visible;
}

type Options = Readonly<Record<string, string>>;

type TextSpec = {
  readonly kind: "text";
  readonly param: string;
  readonly about: string;
  readonly max?: number;
};
type OneSpec = {
  readonly kind: "one";
  readonly param: string;
  readonly about: string;
  readonly options: Options;
};
type ManySpec = {
  readonly kind: "many";
  readonly param: string;
  readonly about: string;
  readonly options: Options;
};

const FEATURE_OPTIONS: Options = Object.fromEntries(
  buildFeatures().map((feature) => [feature.id, feature.label]),
);

// Each field of the plan, with its parameter. `satisfies` makes a new field in PlanInput a compile error
// until it has a parameter here.
const SPECS = {
  projectName: {
    kind: "text",
    param: "name",
    about: "The project's name.",
    max: NAME_LIMITS.max,
  },
  summary: {
    kind: "text",
    param: "summary",
    about: "What the product does: the problem and who has it.",
    max: SUMMARY_LIMITS.max,
  },
  productKind: {
    kind: "one",
    param: "kind",
    about: "The kind of product.",
    options: PRODUCT_KINDS,
  },
  audience: { kind: "text", param: "audience", about: "Who uses the product." },
  signUp: { kind: "one", param: "signup", about: "How people get an account.", options: SIGN_UP },
  additionalRoles: {
    kind: "text",
    param: "roles",
    about: "Roles beyond the template's owner, admin and member.",
  },
  features: {
    kind: "many",
    param: "features",
    about: "The capabilities the product needs to build, comma separated.",
    options: FEATURE_OPTIONS,
  },
  mobileStack: {
    kind: "one",
    param: "mobile",
    about: "The stack for a native mobile app, when the features include one.",
    options: MOBILE_STACKS,
  },
  records: { kind: "text", param: "records", about: "The records the product stores." },
  integrations: {
    kind: "text",
    param: "integrations",
    about: "The external services the product calls.",
  },
  compliance: {
    kind: "many",
    param: "compliance",
    about: "The compliance rules that apply, comma separated.",
    options: COMPLIANCE,
  },
  hosting: { kind: "one", param: "hosting", about: "Where the project runs.", options: HOSTING },
  scale: { kind: "one", param: "scale", about: "The scale expected.", options: SCALE },
  stage: {
    kind: "one",
    param: "stage",
    about: "The stage the project must reach.",
    options: STAGES,
  },
  notes: { kind: "text", param: "notes", about: "Anything else the builders should know." },
} satisfies Record<keyof PlanInput, TextSpec | OneSpec | ManySpec>;

const SPEC_LIST = Object.values(SPECS) as readonly (TextSpec | OneSpec | ManySpec)[];
const KNOWN_PARAMS = new Set(SPEC_LIST.map((spec) => spec.param));

export type BriefRead = {
  plan: PlanInput;
  /** Parts of the address that were not used: `name` for an unknown parameter, `name=value` for a value the planner does not offer. */
  ignored: string[];
};

/**
 * Reads a plan from a link's query string. Unknown parameters and values the planner does not offer are
 * dropped and reported; valid values in the same parameter are kept. A choice with no valid value takes the
 * planner's default.
 */
export function planFromSearch(search: string): BriefRead {
  const params = new URLSearchParams(search);
  const ignored: string[] = [];
  const reject = (param: string, value?: string) => {
    const entry = value === undefined ? param : `${param}=${value}`;
    if (!ignored.includes(entry)) ignored.push(entry);
  };

  for (const key of params.keys()) {
    if (!KNOWN_PARAMS.has(key)) reject(key);
  }

  const text = (spec: TextSpec) => cleanText(params.get(spec.param) ?? "", spec.max);

  const one = <T extends string>(
    spec: { param: string; options: Record<T, string> },
    fallback: T,
  ): T => {
    const value = params.get(spec.param);
    if (value === null || value === "") return fallback;
    if (Object.hasOwn(spec.options, value)) return value as T;
    reject(spec.param, value);
    return fallback;
  };

  const many = <T extends string>(spec: { param: string; options: Record<T, string> }): T[] => {
    const chosen: T[] = [];
    for (const value of (params.get(spec.param) ?? "").split(",").map((item) => item.trim())) {
      if (value === "") continue;
      if (!Object.hasOwn(spec.options, value)) {
        reject(spec.param, value);
      } else if (!chosen.includes(value as T)) {
        chosen.push(value as T);
      }
    }
    return chosen;
  };

  const plan: PlanInput = {
    projectName: text(SPECS.projectName),
    summary: text(SPECS.summary),
    productKind: one(SPECS.productKind, EMPTY_PLAN.productKind),
    audience: text(SPECS.audience),
    signUp: one(SPECS.signUp, EMPTY_PLAN.signUp),
    additionalRoles: text(SPECS.additionalRoles),
    features: many(SPECS.features),
    mobileStack: one(SPECS.mobileStack, EMPTY_PLAN.mobileStack),
    records: text(SPECS.records),
    integrations: text(SPECS.integrations),
    compliance: many(SPECS.compliance),
    hosting: one(SPECS.hosting, EMPTY_PLAN.hosting),
    scale: one(SPECS.scale, EMPTY_PLAN.scale),
    stage: one(SPECS.stage, EMPTY_PLAN.stage),
    notes: text(SPECS.notes),
  };
  return { plan, ignored };
}

/** The query string that holds a plan. Empty answers and defaults are left out, so the link stays short. */
export function planToSearch(plan: PlanInput): string {
  const params = new URLSearchParams();
  const text = (spec: TextSpec, value: string) => {
    const cleaned = cleanText(value, spec.max);
    if (cleaned !== "") params.set(spec.param, cleaned);
  };
  const one = (spec: OneSpec, value: string, fallback: string) => {
    if (value !== fallback) params.set(spec.param, value);
  };
  const many = (spec: ManySpec, values: readonly string[]) => {
    if (values.length > 0) params.set(spec.param, values.join(","));
  };

  text(SPECS.projectName, plan.projectName);
  text(SPECS.summary, plan.summary);
  one(SPECS.productKind, plan.productKind, EMPTY_PLAN.productKind);
  text(SPECS.audience, plan.audience);
  one(SPECS.signUp, plan.signUp, EMPTY_PLAN.signUp);
  text(SPECS.additionalRoles, plan.additionalRoles);
  many(SPECS.features, plan.features);
  one(SPECS.mobileStack, plan.mobileStack, EMPTY_PLAN.mobileStack);
  text(SPECS.records, plan.records);
  text(SPECS.integrations, plan.integrations);
  many(SPECS.compliance, plan.compliance);
  one(SPECS.hosting, plan.hosting, EMPTY_PLAN.hosting);
  one(SPECS.scale, plan.scale, EMPTY_PLAN.scale);
  one(SPECS.stage, plan.stage, EMPTY_PLAN.stage);
  text(SPECS.notes, plan.notes);
  return params.toString();
}

/**
 * The plan as the link carries it, which is what the agent page reads back. Validate this, not the raw
 * answers, so hidden characters cannot make a link pass a length check it then fails.
 */
export function normalizePlan(plan: PlanInput): PlanInput {
  return planFromSearch(planToSearch(plan)).plan;
}

/** The address of the agent page for a plan. */
export function briefUrl(plan: PlanInput): string {
  const url = absoluteUrl(BRIEF_PATH);
  const search = planToSearch(plan);
  return search === "" ? url : `${url}?${search}`;
}

export function briefLinkIsLong(url: string): boolean {
  return url.length > BRIEF_LINK_LIMIT;
}

export type BriefParameter = {
  name: string;
  about: string;
  /** The default when the parameter is left out. Empty for free text and lists. */
  defaultValue: string;
  /** The values the page accepts, with their labels. Null for free text. */
  values: readonly { value: string; label: string }[] | null;
  /** The longest text the page keeps, in characters. */
  max?: number;
};

/** The parameter list the agent page prints, so an agent can read a link without running the page. */
export function briefParameters(): BriefParameter[] {
  return Object.entries(SPECS).map(([field, spec]) => {
    const fallback = EMPTY_PLAN[field as keyof PlanInput];
    if (spec.kind === "text") {
      const text: TextSpec = spec;
      return {
        name: text.param,
        about: text.about,
        defaultValue: "",
        values: null,
        max: text.max,
      };
    }
    return {
      name: spec.param,
      about: spec.about,
      defaultValue: spec.kind === "one" ? String(fallback) : "",
      values: Object.entries(spec.options).map(([value, label]) => ({ value, label })),
    };
  });
}
