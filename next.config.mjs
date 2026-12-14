import { createMDX } from "fumadocs-mdx/next";

// GitHub Pages serves a project site from /<repository>. The deploy workflow passes that path in
// PAGES_BASE_PATH (from actions/configure-pages); a local build is served from the root.
function normalizeBasePath(value) {
  const trimmed = (value ?? "").replace(/^\/+|\/+$/g, "");
  return trimmed === "" ? "" : `/${trimmed}`;
}

const basePath = normalizeBasePath(process.env.PAGES_BASE_PATH);

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Client code reads the base path to address the search index, which Next does not prefix.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default withMDX(config);
