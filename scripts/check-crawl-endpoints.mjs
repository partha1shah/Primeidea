/**
 * Lightweight uptime check for crawl-critical URLs.
 * Fails (exit 1) on timeout, non-2xx, or empty body.
 *
 * Usage:
 *   node scripts/check-crawl-endpoints.mjs
 *   BASE_URL=https://www.primeidea.in node scripts/check-crawl-endpoints.mjs
 */

const BASE_URL = (process.env.BASE_URL || "https://www.primeidea.in").replace(
  /\/$/,
  ""
);
const TIMEOUT_MS = Number(process.env.CHECK_TIMEOUT_MS || 15000);

const ENDPOINTS = [
  { path: "/robots.txt", expectIncludes: ["user-agent", "sitemap"] },
  { path: "/sitemap.xml", expectIncludes: ["urlset", "https://www.primeidea.in"] },
  { path: "/", expectIncludes: ["PrimeIdea"] },
];

async function checkOne({ path, expectIncludes }) {
  const url = `${BASE_URL}${path}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = Date.now();

  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent": "PrimeIdeaCrawlUptime/1.0 (+https://www.primeidea.in)",
        accept: "*/*",
      },
    });
    const text = await res.text();
    const lower = text.toLowerCase();
    const ms = Date.now() - started;

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} in ${ms}ms`);
    }
    if (!text || !text.trim()) {
      throw new Error(`Empty body in ${ms}ms`);
    }
    for (const needle of expectIncludes) {
      if (!lower.includes(String(needle).toLowerCase())) {
        throw new Error(`Missing expected content "${needle}" in ${ms}ms`);
      }
    }

    console.log(`OK  ${url} (${res.status}, ${ms}ms, ${text.length} bytes)`);
    return true;
  } catch (err) {
    const reason =
      err?.name === "AbortError"
        ? `Timeout after ${TIMEOUT_MS}ms`
        : err?.message || String(err);
    console.error(`FAIL ${url} — ${reason}`);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
for (const endpoint of ENDPOINTS) {
  results.push(await checkOne(endpoint));
}

const failed = results.filter((ok) => !ok).length;
if (failed > 0) {
  console.error(`\n${failed}/${ENDPOINTS.length} crawl endpoint(s) failed.`);
  process.exit(1);
}

console.log(`\nAll ${ENDPOINTS.length} crawl endpoints OK.`);
