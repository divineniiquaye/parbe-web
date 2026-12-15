// The project planner. It turns the answers in the plan form into a requirements document written for
// the Parbe template: which features the template already covers, which ones remain to build, which
// template rules apply, and where the guide for each remaining feature is. Pure code: no React and no
// I/O, so the same function runs in the browser, in a unit test and in a build step.

import { absoluteUrl, site } from "../site.ts";

export const PRODUCT_KINDS = {
  saas: "Multi-tenant product: each customer works in their own organization",
  internal: "Internal tool: one company, one organization",
  marketplace: "Marketplace: buyers and sellers belong to separate organizations",
  community: "Community or membership platform",
  other: "Something else",
} as const;
export type ProductKind = keyof typeof PRODUCT_KINDS;

export const SIGN_UP = {
  "invitation-only": "Invitation only: people join an organization when someone invites them",
  open: "Open: anyone with a verified email can create an account",
} as const;
export type SignUpId = keyof typeof SIGN_UP;

/** The headings the planner groups build features under, in the order it shows them. */
export const FEATURE_GROUPS = {
  communication: "Communication",
  product: "Product",
  integrations: "Integrations and scheduled work",
  enterprise: "Enterprise and compliance",
  security: "Security",
  operations: "Operations",
  platforms: "Platforms",
} as const;
export type FeatureGroupId = keyof typeof FEATURE_GROUPS;

/**
 * `coverage: "template"` means the Parbe template ships the feature. `"build"` means it does not, and
 * `guide` is the page of the Parbe docs that explains how to add it. Every build feature has a `group`.
 */
export type Feature = {
  id: string;
  label: string;
  coverage: "template" | "build";
  note: string;
  guide?: string;
  group?: FeatureGroupId;
};

export const FEATURES: readonly Feature[] = [
  {
    id: "sign-in",
    label: "Email code sign-in",
    coverage: "template",
    note: "Better Auth one-time codes in the admin app. Codes need a mail sender in production.",
  },
  {
    id: "organizations",
    label: "Organizations and members",
    coverage: "template",
    note: "Every organization-scoped row carries org_id, and every query filters by it.",
  },
  {
    id: "roles",
    label: "Owner, admin and member roles",
    coverage: "template",
    note: "Roles come from the membership in the organization, never from a token.",
  },
  {
    id: "invitations",
    label: "Invitations by verified email",
    coverage: "template",
    note: "The template records invitations. Sending the invitation email is an extension point.",
  },
  {
    id: "audit",
    label: "Audit log of every write",
    coverage: "template",
    note: "One row per write, in the same transaction as the write.",
  },
  {
    id: "public-site",
    label: "Public marketing pages",
    coverage: "template",
    note: "The public site app, separate from the signed-in workspace.",
  },
  {
    id: "email",
    label: "Transactional email beyond sign-in codes",
    coverage: "build",
    note: "Invitations, receipts and alerts. The template only sends one-time codes, through a hook.",
    guide: "/docs/extensions/email/",
    group: "communication",
  },
  {
    id: "sms",
    label: "SMS codes or messages",
    coverage: "build",
    note: "Better Auth's phone number plugin is available; no SMS provider is wired in.",
    guide: "/docs/extensions/sms/",
    group: "communication",
  },
  {
    id: "notifications",
    label: "In-app, email and push notifications",
    coverage: "build",
    note: "Not in the template. Each notification belongs to one person in one organization.",
    guide: "/docs/extensions/notifications/",
    group: "communication",
  },
  {
    id: "uploads",
    label: "File uploads",
    coverage: "build",
    note: "Not in the template. Limits and permissions must be enforced on the server.",
    guide: "/docs/extensions/uploads/",
    group: "product",
  },
  {
    id: "ai",
    label: "AI features",
    coverage: "build",
    note: "Not in the template. Model keys stay on the server and every AI action is audited.",
    guide: "/docs/extensions/ai/",
    group: "product",
  },
  {
    id: "payments",
    label: "Payments and subscriptions",
    coverage: "build",
    note: "Not in the template. Payment provider webhooks must be verified on the raw body.",
    guide: "/docs/extensions/payments/",
    group: "product",
  },
  {
    id: "cms",
    label: "Content management for the public site",
    coverage: "build",
    note: "The public site's pages are code. Editors need a CMS to publish without a deploy.",
    guide: "/docs/extensions/cms/",
    group: "product",
  },
  {
    id: "analytics",
    label: "Web and product analytics",
    coverage: "build",
    note: "Not in the template. Events carry opaque ids, never personal data.",
    guide: "/docs/extensions/analytics/",
    group: "product",
  },
  {
    id: "realtime",
    label: "Live updates",
    coverage: "build",
    note: "Not in the template. Start with polling; subscriptions are authorized per organization.",
    guide: "/docs/extensions/realtime/",
    group: "product",
  },
  {
    id: "search",
    label: "Search across records",
    coverage: "build",
    note: "Not in the template. Search results must be filtered by organization.",
    guide: "/docs/extensions/search-and-data/",
    group: "product",
  },
  {
    id: "reports",
    label: "Reports and exports",
    coverage: "build",
    note: "Not in the template. Exports are an audited read of organization data.",
    guide: "/docs/extensions/search-and-data/",
    group: "product",
  },
  {
    id: "languages",
    label: "Several languages",
    coverage: "build",
    note: "Not in the template. Dates, money and time zones already have typed helpers.",
    guide: "/docs/extensions/localization-and-flags/",
    group: "product",
  },
  {
    id: "flags",
    label: "Feature flags",
    coverage: "build",
    note: "Not in the template.",
    guide: "/docs/extensions/localization-and-flags/",
    group: "product",
  },
  {
    id: "webhooks",
    label: "Webhooks to and from other systems",
    coverage: "build",
    note: "Not in the template. Outgoing requests are signed; incoming ones are verified.",
    guide: "/docs/extensions/webhooks-and-jobs/",
    group: "integrations",
  },
  {
    id: "jobs",
    label: "Background jobs and queues",
    coverage: "build",
    note: "Not in the template. Jobs are written in the same transaction as the change, through an outbox.",
    guide: "/docs/extensions/webhooks-and-jobs/",
    group: "integrations",
  },
  {
    id: "cron",
    label: "Scheduled jobs (cron)",
    coverage: "build",
    note: "Not in the template, which purges expired sessions at sign-in instead.",
    guide: "/docs/extensions/scheduled-jobs/",
    group: "integrations",
  },
  {
    id: "sso",
    label: "Single sign-on with SAML or OIDC",
    coverage: "build",
    note: "Better Auth's SSO plugin supports OIDC and SAML 2.0. The template does not configure it.",
    guide: "/docs/extensions/sso-and-scim/",
    group: "enterprise",
  },
  {
    id: "scim",
    label: "Automatic user provisioning (SCIM)",
    coverage: "build",
    note: "Not in the template. Enterprise customers often require it.",
    guide: "/docs/extensions/sso-and-scim/",
    group: "enterprise",
  },
  {
    id: "audit-export",
    label: "Audit log export and streaming to a SIEM",
    coverage: "build",
    note: "The template keeps the audit log but has no export. It records writes, not reads.",
    guide: "/docs/extensions/audit-and-compliance/",
    group: "enterprise",
  },
  {
    id: "data-rights",
    label: "Data export and deletion on request",
    coverage: "build",
    note: "Not in the template. Needed for GDPR-style access and erasure requests.",
    guide: "/docs/extensions/audit-and-compliance/",
    group: "enterprise",
  },
  {
    id: "app-security",
    label: "Application security review and testing",
    coverage: "build",
    note: "The template scopes and audits its own routes. New features need isolation tests and a review.",
    guide: "/docs/extensions/security/application/",
    group: "security",
  },
  {
    id: "dependency-scanning",
    label: "Dependency vulnerability and license checks",
    coverage: "build",
    note: "Dependabot updates are in the template. Nothing in CI fails on a known vulnerability.",
    guide: "/docs/extensions/security/dependencies/",
    group: "security",
  },
  {
    id: "csp",
    label: "Full Content Security Policy",
    coverage: "build",
    note: "Both apps send framing, MIME, referrer and HSTS headers. The policy only blocks framing.",
    guide: "/docs/extensions/security/headers/",
    group: "security",
  },
  {
    id: "geolocation",
    label: "IP geolocation",
    coverage: "build",
    note: "Not in the template. IP addresses and locations are personal data.",
    guide: "/docs/extensions/security/geolocation/",
    group: "security",
  },
  {
    id: "rate-limits",
    label: "Per-person rate limits and quotas",
    coverage: "build",
    note: "Sign-in is limited, and the API limits each client address on /v1, counted per instance.",
    guide: "/docs/extensions/security/rate-limits/",
    group: "security",
  },
  {
    id: "observability",
    label: "Error reporting and metrics",
    coverage: "build",
    note: "The API has request ids, an access log and tracing spans. Hosted error reporting is not wired in.",
    guide: "/docs/extensions/observability-and-limits/",
    group: "operations",
  },
  {
    id: "mobile",
    label: "Native mobile app for iOS and Android",
    coverage: "build",
    note: "Not in the template. Choose Expo with Uniwind, NitroUI or Exact.",
    guide: "/docs/extensions/mobile/",
    group: "platforms",
  },
];

/** The mobile stacks the planner offers when the plan asks for a native app. */
export const MOBILE_STACKS = {
  expo: "Expo with Uniwind: React Native with Expo's SDK and build service. Stable; the default.",
  "nitro-ui": "NitroUI: React on native UIKit and Android views, styled with Uniwind. Version 0.6.",
  exact: "Exact: Expo's Rust-based framework, with views in its Contract language. No release yet.",
} as const;
export type MobileStackId = keyof typeof MOBILE_STACKS;

export const COMPLIANCE = {
  gdpr: "GDPR: personal data of people in the European Economic Area or the United Kingdom",
  soc2: "SOC 2: readiness for an audit of security controls",
  iso27001: "ISO/IEC 27001: information security management",
  hipaa: "HIPAA: health information in the United States",
  pci: "PCI DSS: payment card data",
  none: "None identified yet",
} as const;
export type ComplianceId = keyof typeof COMPLIANCE;

export const HOSTING = {
  vercel: "Vercel: the template's default for the apps and the API container",
  "github-pages": "GitHub Pages: static files only",
  container: "Your own container platform",
  undecided: "Not decided yet",
} as const;
export type HostingId = keyof typeof HOSTING;

export const SCALE = {
  small: "Under 1,000 users",
  medium: "1,000 to 100,000 users",
  large: "Over 100,000 users",
  unknown: "Not known yet",
} as const;
export type ScaleId = keyof typeof SCALE;

export const STAGES = {
  prototype: "Prototype: trying ideas with a few people",
  beta: "Beta: real users and real data, not yet public",
  production: "Production: a public launch",
} as const;
export type StageId = keyof typeof STAGES;

export type PlanInput = {
  projectName: string;
  summary: string;
  productKind: ProductKind;
  audience: string;
  signUp: SignUpId;
  additionalRoles: string;
  features: readonly string[];
  mobileStack: MobileStackId;
  records: string;
  integrations: string;
  compliance: readonly ComplianceId[];
  hosting: HostingId;
  scale: ScaleId;
  stage: StageId;
  notes: string;
};

export const EMPTY_PLAN: PlanInput = {
  projectName: "",
  summary: "",
  productKind: "saas",
  audience: "",
  signUp: "invitation-only",
  additionalRoles: "",
  features: [],
  mobileStack: "expo",
  records: "",
  integrations: "",
  compliance: [],
  hosting: "vercel",
  scale: "unknown",
  stage: "prototype",
  notes: "",
};

export const NAME_LIMITS = { min: 2, max: 60 } as const;
export const SUMMARY_LIMITS = { min: 20, max: 1000 } as const;

export type PlanIssue = { field: "projectName" | "summary"; message: string };

export type PlanResult = {
  issues: PlanIssue[];
  warnings: string[];
  markdown: string;
};

/** The build features the plan can ask for, in catalogue order. */
export function buildFeatures(): Feature[] {
  return FEATURES.filter((feature) => feature.coverage === "build");
}

/** The build features under each group heading, in the order the planner shows them. Empty groups are left out. */
export function groupedBuildFeatures(): {
  id: FeatureGroupId;
  label: string;
  features: Feature[];
}[] {
  return (Object.keys(FEATURE_GROUPS) as FeatureGroupId[])
    .map((id) => ({
      id,
      label: FEATURE_GROUPS[id],
      features: buildFeatures().filter((feature) => feature.group === id),
    }))
    .filter((group) => group.features.length > 0);
}

/** Split a multi-line answer into its non-empty, trimmed lines. */
export function splitLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/** Checks that must pass before the document can be downloaded. */
export function validatePlan(input: PlanInput): PlanIssue[] {
  const issues: PlanIssue[] = [];

  const name = input.projectName.trim();
  if (name.length < NAME_LIMITS.min || name.length > NAME_LIMITS.max) {
    issues.push({
      field: "projectName",
      message: `Give the project a name of ${NAME_LIMITS.min} to ${NAME_LIMITS.max} characters.`,
    });
  }

  const summary = input.summary.trim();
  if (summary.length < SUMMARY_LIMITS.min) {
    issues.push({
      field: "summary",
      message: `Describe the product in at least ${SUMMARY_LIMITS.min} characters.`,
    });
  } else if (summary.length > SUMMARY_LIMITS.max) {
    issues.push({
      field: "summary",
      message: `Keep the summary to ${SUMMARY_LIMITS.max} characters or fewer.`,
    });
  }

  return issues;
}

/** Things that do not block the document but change what the plan can use. */
export function collectWarnings(input: PlanInput): string[] {
  const warnings: string[] = [];

  if (input.hosting === "github-pages") {
    warnings.push(
      "GitHub Pages serves static files only. The Rust API needs a host that runs containers, so " +
        "GitHub Pages can host the marketing site and the docs, not the whole platform.",
    );
  }

  if (input.features.includes("mobile")) {
    const mobileWarning = MOBILE_WARNINGS[input.mobileStack];
    if (mobileWarning) warnings.push(mobileWarning);
  }

  if (input.compliance.length === 0) {
    warnings.push(
      "Compliance is not answered. Choose the frameworks that apply, or None identified yet.",
    );
  }

  return warnings;
}

/** Warnings for the mobile stacks that are not yet stable. Expo with Uniwind needs none. */
const MOBILE_WARNINGS: Partial<Record<MobileStackId, string>> = {
  "nitro-ui":
    "NitroUI is at version 0.6 and its Uniwind styling is in alpha, so expect breaking changes " +
    "between releases. iOS builds need an Apple Silicon Mac with Xcode.",
  exact:
    "Exact has no versioned release yet and is installed from a checkout of its repository, so pin a " +
    "commit and treat the app as an experiment. Its tooling needs Bun and Rust.",
};

/** The Mobile app section of the document, for the chosen stack. */
const MOBILE_SECTIONS: Record<MobileStackId, { guide: string; bullets: string[] }> = {
  expo: {
    guide: "/docs/extensions/mobile/expo/",
    bullets: [
      "Stack: Expo with Uniwind, in its own `mobile/` folder. Expo Router for screens, EAS Build and Submit for releases.",
      "Styling: Uniwind, with the brand tokens copied from `packages/brand` into `global.css`.",
      "Sign-in: the same email one-time code as the admin app, through Better Auth's Expo plugin. The session is kept " +
        "in `expo-secure-store`, which uses the Keychain and the Android Keystore.",
    ],
  },
  "nitro-ui": {
    guide: "/docs/extensions/mobile/nitro-ui/",
    bullets: [
      "Stack: NitroUI 0.6, in its own `mobile/` folder, with the `ios/` and `android/` projects committed.",
      "Styling: Uniwind's NitroUI plugin, with the brand tokens copied from `packages/brand` into the app's CSS entry.",
      "Sign-in: the same email one-time code as the admin app, with Better Auth's bearer plugin. The session token is " +
        "kept in the Keychain or the Android Keystore, never in MMKV.",
    ],
  },
  exact: {
    guide: "/docs/extensions/mobile/exact/",
    bullets: [
      "Stack: Exact, from a pinned commit, in its own `mobile/` folder. Views in Contract, data in TypeScript or Rust.",
      "Styling: CSS properties in Contract, with the brand tokens imported into `app.forma`.",
      "Sign-in: the same email one-time code as the admin app, with Better Auth's bearer plugin. The session token is " +
        "kept in Exact's secrets interface, once it is confirmed to use the Keychain and the Keystore.",
    ],
  },
};

/** The compliance list without the "none" marker, which only stands on its own. */
function activeCompliance(input: PlanInput): ComplianceId[] {
  return input.compliance.filter((id) => id !== "none");
}

/** A file name for the download, derived from the project name. */
export function planFileName(projectName: string): string {
  const slug = projectName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `project-requirements-${slug || "project"}.md`;
}

function openQuestionsFor(
  input: PlanInput,
  records: readonly string[],
  integrations: readonly string[],
  compliance: readonly ComplianceId[],
  additionalRoles: readonly string[],
): string[] {
  const questions: string[] = [];
  if (records.length === 0) questions.push("Which records does the product store?");
  if (integrations.length === 0) questions.push("Which external services will it call?");
  if (input.compliance.length === 0) {
    questions.push("Does the product store personal or payment data?");
  }
  if (additionalRoles.length === 0) {
    questions.push("Do the three template roles cover every person who uses the product?");
  }
  if (input.hosting === "undecided") questions.push("Where will the API and the apps run?");
  if (input.features.length === 0) {
    questions.push("Which features beyond the template are needed for the first release?");
  }
  return questions;
}

/**
 * Build the requirements document. The markdown is always produced so the preview can show a draft;
 * the caller must check `issues` before offering the document as a download.
 */
export function buildRequirements(input: PlanInput, options: { today?: string } = {}): PlanResult {
  const issues = validatePlan(input);
  const warnings = collectWarnings(input);

  const name = input.projectName.trim() || "Untitled project";
  const summary = input.summary.trim();
  const records = splitLines(input.records);
  const integrations = splitLines(input.integrations);
  const additionalRoles = splitLines(input.additionalRoles);
  const notes = input.notes.trim();
  const compliance = activeCompliance(input);
  const templateFeatures = FEATURES.filter((feature) => feature.coverage === "template");
  const requestedFeatures = buildFeatures().filter((feature) =>
    input.features.includes(feature.id),
  );
  const openQuestions = openQuestionsFor(input, records, integrations, compliance, additionalRoles);

  const out: string[] = [];
  const heading = (title: string) => out.push("", `## ${title}`, "");
  const bullets = (items: readonly string[]) => items.forEach((item) => out.push(`- ${item}`));

  out.push(`# ${name}: project requirements`);
  if (options.today) {
    out.push("", `Planned on ${options.today} with the Parbe planner.`);
  }

  heading("Summary");
  out.push(summary || "Not written yet.");

  heading("Product and audience");
  out.push(`- Product: ${PRODUCT_KINDS[input.productKind]}`);
  out.push(`- Audience: ${input.audience.trim() || "Not described yet."}`);
  out.push(`- Stage: ${STAGES[input.stage]}`);
  out.push(`- Expected scale: ${SCALE[input.scale]}`);

  heading("Users, roles and sign-up");
  out.push(`- Sign-up: ${SIGN_UP[input.signUp]}`);
  out.push("- Template roles: owner, admin and member. Owners grant the owner and admin roles.");
  out.push(
    additionalRoles.length > 0
      ? `- Additional roles to design: ${additionalRoles.join("; ")}.`
      : "- Additional roles: none beyond the template roles.",
  );

  heading("Features");
  out.push("Included by the Parbe template:", "");
  bullets(templateFeatures.map((feature) => `${feature.label}. ${feature.note}`));
  out.push("", "Requested beyond the template:", "");
  if (requestedFeatures.length > 0) {
    bullets(
      requestedFeatures.map((feature) => {
        const guide = feature.guide ? ` Guide: ${absoluteUrl(feature.guide)}` : "";
        return `${feature.label}. ${feature.note}${guide}`;
      }),
    );
  } else {
    out.push("- None selected.");
  }

  heading("Data");
  if (records.length > 0) {
    bullets(records);
    out.push(
      "",
      "For each record, decide whether it belongs to an organization. If it does, it carries " +
        "`org_id`, its migration adds a foreign key to the organizations table, and every query " +
        "filters by `org_id`, including reads.",
    );
  } else {
    out.push("Not described yet.");
  }

  heading("Integrations");
  if (integrations.length > 0) {
    bullets(integrations);
  } else {
    out.push("None identified yet.");
  }

  if (input.features.includes("mobile")) {
    const mobile = MOBILE_SECTIONS[input.mobileStack];
    heading("Mobile app");
    bullets([
      "Platforms: iOS and Android.",
      ...mobile.bullets,
      "API calls: the app sends a 15-minute access token from Better Auth to the Rust API, with `X-Org-Id`. " +
        "Roles still come from the membership.",
      "Decide: which screens ship first, whether the app works offline, and how a release is signed and published.",
    ]);
    out.push(
      "",
      `Stack guide: ${absoluteUrl(mobile.guide)}`,
      `Plan: ${absoluteUrl("/docs/extensions/mobile/plan/")}`,
    );
  }

  heading("Compliance and security");
  if (compliance.length > 0) {
    bullets(compliance.map((id) => COMPLIANCE[id]));
    out.push(
      "",
      "The template is not certified for any framework. Each item needs its own review before " +
        "real personal or payment data is stored.",
    );
  } else if (input.compliance.includes("none")) {
    out.push("None identified yet.");
  } else {
    out.push("Not answered yet.");
  }
  out.push(
    "",
    "Secrets come from the environment only and never reach a browser. Writes are audited. The " +
      "audit log does not record reads or sign-in events, so decide whether those need recording.",
  );

  heading("Hosting and launch");
  out.push(`- Hosting: ${HOSTING[input.hosting]}`);
  out.push(`- Stage: ${STAGES[input.stage]}`);
  if (warnings.length > 0) {
    out.push("", "Warnings:", "");
    bullets(warnings);
  }

  if (notes) {
    heading("Notes");
    out.push(notes);
  }

  heading("Next steps with the template");
  out.push(
    `1. Create a repository from the template: ${site.templateGenerator}`,
    "2. Follow the first run in the operations guide: `mise trust`, `mise install`, `mise run install`.",
    "3. Keep this document in the new repository, for example as `docs/requirements.md`.",
    "4. For each feature to build, add a migration first, then a feature folder, as the architecture guide describes.",
    "5. Resolve the compliance questions above before any real user data is stored.",
  );

  heading("Open questions");
  if (openQuestions.length > 0) {
    bullets(openQuestions);
  } else {
    out.push("None at the moment.");
  }

  return {
    issues,
    warnings,
    markdown: `${out.join("\n")}\n`,
  };
}
