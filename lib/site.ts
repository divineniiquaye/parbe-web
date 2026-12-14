// Site-wide constants. Everything here is public: no secret belongs in this file.

export const site = {
  name: "Parbe",
  tagline: "An enterprise structured boilerplate for building production platforms.",
  description:
    "Parbe is a neutral boilerplate: a Rust API, two Next.js apps, identity, organizations, roles, an audit log and the operating rules to run it.",
  // The public origin of the deployed site. The path is added by the base path below.
  origin: "https://divineniiquaye.github.io",
  license: "MIT",
  templateRepository: "https://github.com/divineniiquaye/parbe",
  templateGenerator: "https://github.com/divineniiquaye/parbe/generate",
  siteRepository: "https://github.com/divineniiquaye/parbe-web",
  skillsRepository: "https://github.com/divineniiquaye/parbe-skills",
} as const;

// Set at build time from next.config.mjs. Empty for a site served from the root.
export const basePath: string = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Next.js prefixes links and assets with the base path, but not URLs that code builds itself.
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) {
    throw new Error(`withBasePath expects an absolute path, got "${path}".`);
  }
  return `${basePath}${path}`;
}

export const searchIndexUrl = withBasePath("/api/search");

/** The absolute address of a site path, for links that leave the site, such as a generated document. */
export function absoluteUrl(path: string): string {
  return `${site.origin}${withBasePath(path)}`;
}
