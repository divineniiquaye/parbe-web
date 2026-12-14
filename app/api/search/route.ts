import { createFromSource } from "fumadocs-core/search/server";

import { source } from "@/lib/source";

// Rendered once at build time: the static export writes the search index as a file the search dialog reads.
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source);
