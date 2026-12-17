/**
 * Canonical slug routes + SEO helpers for Wealth Tools.
 */

import { WEALTH_TOOL_SEO } from "@/lib/wealthTools/toolSeoContent";
import {
  TOOL_ID_TO_SLUG,
  TOOL_SLUG_TO_ID,
  getAllWealthToolSlugs,
  getToolPath,
} from "@/lib/wealthTools/toolSlugs";

export {
  TOOL_ID_TO_SLUG,
  TOOL_SLUG_TO_ID,
  getAllWealthToolSlugs,
  getToolPath,
};

export function getWealthToolBySlug(slug) {
  const id = TOOL_SLUG_TO_ID[String(slug || "").toLowerCase()];
  if (!id) return null;
  return WEALTH_TOOL_SEO.find((tool) => tool.id === id) || null;
}

export function getWealthToolById(id) {
  return WEALTH_TOOL_SEO.find((tool) => tool.id === id) || null;
}

export function enrichToolWithRoute(tool) {
  const slug = TOOL_ID_TO_SLUG[tool.id];
  return {
    ...tool,
    slug,
    path: `/wealth-tools/${slug}`,
    url: `https://www.primeidea.in/wealth-tools/${slug}`,
  };
}

/** One-line answers for llms.txt */
export function getWealthToolsLlmsLines() {
  return WEALTH_TOOL_SEO.map((tool) => {
    const { path, title, short } = enrichToolWithRoute(tool);
    return `- [${title}](https://www.primeidea.in${path}): ${short}`;
  });
}
