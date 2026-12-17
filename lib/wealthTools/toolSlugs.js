/**
 * Lightweight slug map — safe for middleware (Edge) and shared with routes.
 */

/** @type {Record<string, string>} tool id → URL slug */
export const TOOL_ID_TO_SLUG = {
  sip: "sip-calculator",
  lumpsum: "lumpsum-calculator",
  retirement: "retirement-corpus-calculator",
  fire: "fire-calculator",
  education: "child-education-calculator",
  insurance: "insurance-need-calculator",
  allocation: "asset-allocation-checker",
  emergency: "emergency-fund-calculator",
  swp: "swp-calculator",
  "cagr-xirr": "cagr-xirr-calculator",
  "emi-vs-invest": "emi-vs-investment",
};

/** @type {Record<string, string>} slug → tool id */
export const TOOL_SLUG_TO_ID = Object.fromEntries(
  Object.entries(TOOL_ID_TO_SLUG).map(([id, slug]) => [slug, id])
);

export function getAllWealthToolSlugs() {
  return Object.values(TOOL_ID_TO_SLUG);
}

export function getToolPath(idOrSlug) {
  const key = String(idOrSlug || "").toLowerCase();
  if (TOOL_ID_TO_SLUG[key]) {
    return `/wealth-tools/${TOOL_ID_TO_SLUG[key]}`;
  }
  if (TOOL_SLUG_TO_ID[key]) {
    return `/wealth-tools/${key}`;
  }
  return "/wealth-tools";
}
