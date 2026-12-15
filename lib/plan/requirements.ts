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

/**
 * `coverage: "template"` means the Parbe template ships the feature. `"build"` means it does not, and
 * `guide` is the page of the Parbe docs that explains how to add it.
 */
export type Feature = {
  id: string;
  label: string;
  coverage: "template" | "build";
  note: string;
  guide?: string;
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
    id: "payments",
    label: "Payments and subscriptions",
    coverage: "build",
    note: "Not in the template. Payment provider webhooks must be verified on the raw body.",
    guide: "/docs/extensions/payments/",
  },
  {
    id: "email",
    label: "Transactional email beyond sign-in codes",
    coverage: "build",
    note: "Invitations, receipts and alerts. The template only sends one-time codes, through a hook.",
    guide: "/docs/extensions/email/",
  },
  {
    id: "sms",
    label: "SMS codes or messages",
    coverage: "build",
    note: "Better Auth's phone number plugin is available; no SMS provider is wired in.",
    guide: "/docs/extensions/sms/",
  },
  {
    id: "uploads",
    label: "File uploads",
    coverage: "build",
    note: "Not in the template. Limits and permissions must be enforced on the server.",
    guide: "/docs/extensions/uploads/",
  },
  {
    id: "ai",
    label: "AI features",
    coverage: "build",
    note: "Not in the template. Model keys stay on the server and every AI action is audited.",
    guide: "/docs/extensions/ai/",
  },
  {
    id: "webhooks",
    label: "Webhooks to and from other systems",
    coverage: "build",
    note: "Not in the template. Outgoing requests are signed; incoming ones are verified.",
    guide: "/docs/extensions/webhooks-and-jobs/",
  },
  {
    id: "jobs",
    label: "Background jobs and scheduled work",
    coverage: "build",
    note: "Not in the template. Migrations never run at API startup, and jobs need the same rules.",
    guide: "/docs/extensions/webhooks-and-jobs/",
  },
  {
    id: "sso",
    label: "Single sign-on with SAML or OIDC",
    coverage: "build",
    note: "Better Auth's SSO plugin supports OIDC and SAML 2.0. The template does not configure it.",
    guide: "/docs/extensions/sso-and-scim/",
  },
  {
    id: "scim",
    label: "Automatic user provisioning (SCIM)",
    coverage: "build",
    note: "Not in the template. Enterprise customers often require it.",
    guide: "/docs/extensions/sso-and-scim/",
  },
  {
    id: "audit-export",
    label: "Audit log export and streaming to a SIEM",
    coverage: "build",
    note: "The template keeps the audit log but has no export. It records writes, not reads.",
    guide: "/docs/extensions/audit-and-compliance/",
  },
  {
    id: "data-rights",
    label: "Data export and deletion on request",
    coverage: "build",
    note: "Not in the template. Needed for GDPR-style access and erasure requests.",
    guide: "/docs/extensions/audit-and-compliance/",
  },
  {
    id: "search",
    label: "Search across records",
    coverage: "build",
    note: "Not in the template. Search results must be filtered by organization.",
    guide: "/docs/extensions/search-and-data/",
  },
  {
    id: "reports",
    label: "Reports and exports",
    coverage: "build",
    note: "Not in the template. Exports are an audited read of organization data.",
    guide: "/docs/extensions/search-and-data/",
  },
  {
    id: "observability",
    label: "Error reporting and metrics",
    coverage: "build",
    note: "The API has request ids, an access log and tracing spans. Hosted error reporting is not wired in.",
    guide: "/docs/extensions/observability-and-limits/",
  },
  {
    id: "rate-limits",
    label: "API rate limits",
    coverage: "build",
    note: "Sign-in limits are in the template. Limits for the API itself are not.",
    guide: "/docs/extensions/observability-and-limits/",
  },
  {
    id: "languages",
    label: "Several languages",
    coverage: "build",
    note: "Not in the template. Dates, money and time zones already have typed helpers.",
    guide: "/docs/extensions/localization-and-flags/",
  },
  {
    id: "flags",
    label: "Feature flags",
    coverage: "build",
    note: "Not in the template.",
    guide: "/docs/extensions/localization-and-flags/",
  },
  {
    id: "mobile",
    label: "Native mobile app for iOS and Android",
    coverage: "build",
    note: "Not in the template. The guide plans one built with NitroUI and styled with Uniwind.",
    guide: "/docs/extensions/mobile/",
  },
  {
    id: "realtime",
    label: "Live updates",
    coverage: "build",
    note: "Not in the template.",
    guide: "/docs/extensions/",
  },
];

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
    warnings.push(
      "NitroUI is at version 0.6 and its Uniwind styling is in alpha, so expect breaking changes " +
        "between releases. iOS builds need an Apple Silicon Mac with Xcode.",
    );
  }

  if (input.compliance.length === 0) {
    warnings.push(
      "Compliance is not answered. Choose the frameworks that apply, or None identified yet.",
    );
  }

  return warnings;
}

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
    heading("Mobile app");
    bullets([
      "Platforms: iOS and Android, from one NitroUI app in its own `mobile/` folder.",
      "Styling: Uniwind, with the brand tokens copied from `packages/brand` into the app's CSS entry.",
      "Sign-in: the same email one-time code as the admin app, with a bearer session instead of a cookie. " +
        "The session token is kept in the Keychain or the Android Keystore, never in plain storage.",
      "API calls: the app sends a 15-minute access token from Better Auth to the Rust API, with `X-Org-Id`. " +
        "Roles still come from the membership.",
      "Decide: which screens ship first, whether the app works offline, and how a release is signed and published.",
    ]);
    out.push("", `Plan: ${absoluteUrl("/docs/extensions/mobile-plan/")}`);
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
