/**
 * Crawl-critical uptime checks for robots.txt, sitemap.xml, and the home page.
 * Used by the GitHub Action, the local npm script, and /api/crawl-health.
 */

export const DEFAULT_TIMEOUT_MS = 15000;
export const DEFAULT_RETRIES = 1;
export const RETRY_DELAY_MS = 1500;

const WWW_ORIGIN = "https://www.primeidea.in";

/** @typedef {{
 *   id: string,
 *   url: string,
 *   kind: "robots" | "sitemap" | "home",
 *   allowRedirects?: boolean,
 * }} CrawlTarget */

/** @type {CrawlTarget[]} */
export const CRAWL_TARGETS = [
  {
    id: "www-robots",
    url: `${WWW_ORIGIN}/robots.txt`,
    kind: "robots",
    allowRedirects: false,
  },
  {
    id: "apex-robots",
    url: "https://primeidea.in/robots.txt",
    kind: "robots",
    allowRedirects: true,
  },
  {
    id: "http-apex-robots",
    url: "http://primeidea.in/robots.txt",
    kind: "robots",
    allowRedirects: true,
  },
  {
    id: "www-sitemap",
    url: `${WWW_ORIGIN}/sitemap.xml`,
    kind: "sitemap",
    allowRedirects: false,
  },
  {
    id: "www-home",
    url: `${WWW_ORIGIN}/`,
    kind: "home",
    allowRedirects: false,
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function robotsLines(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim().toLowerCase())
    .filter(Boolean);
}

export function validateRobotsTxt(text) {
  const lines = robotsLines(text);
  if (!lines.some((line) => line.startsWith("user-agent:"))) {
    return 'robots.txt is missing a "User-agent" rule';
  }
  if (!lines.some((line) => line.startsWith("sitemap:"))) {
    return 'robots.txt is missing a "Sitemap" line';
  }
  if (!lines.some((line) => line === "allow: /")) {
    return 'robots.txt is missing "Allow: /"';
  }
  if (lines.includes("disallow: /")) {
    return 'robots.txt blocks the whole site with "Disallow: /"';
  }
  if (!text.toLowerCase().includes("https://www.primeidea.in/sitemap.xml")) {
    return "robots.txt does not point at the live sitemap URL";
  }
  return null;
}

export function validateSitemapXml(text) {
  const lower = text.toLowerCase();
  if (!lower.includes("<urlset") && !lower.includes("<sitemapindex")) {
    return "sitemap.xml is missing urlset/sitemapindex";
  }
  if (!lower.includes("https://www.primeidea.in")) {
    return "sitemap.xml does not list the canonical www host";
  }
  return null;
}

export function validateHomeHtml(text) {
  if (!/primeidea/i.test(text)) {
    return "home page HTML does not mention PrimeIdea";
  }
  return null;
}

function validateBody(kind, text) {
  if (kind === "robots") return validateRobotsTxt(text);
  if (kind === "sitemap") return validateSitemapXml(text);
  return validateHomeHtml(text);
}

async function fetchWithTimeout(url, { timeoutMs, redirect }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "GET",
      redirect,
      signal: controller.signal,
      headers: {
        "user-agent": "PrimeIdeaCrawlUptime/1.1 (+https://www.primeidea.in)",
        accept: "*/*",
        "cache-control": "no-cache",
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * @param {CrawlTarget} target
 * @param {{ timeoutMs?: number }} [options]
 */
export async function checkTarget(target, options = {}) {
  const timeoutMs = Number(options.timeoutMs || DEFAULT_TIMEOUT_MS);
  const started = Date.now();
  const redirect = target.allowRedirects ? "follow" : "manual";

  try {
    const res = await fetchWithTimeout(target.url, { timeoutMs, redirect });
    const ms = Date.now() - started;
    const status = res.status;

    if (!target.allowRedirects && status >= 300 && status < 400) {
      const location = res.headers.get("location") || "";
      return {
        id: target.id,
        url: target.url,
        ok: false,
        status,
        ms,
        error: `Unexpected redirect ${status}${location ? ` to ${location}` : ""}`,
      };
    }

    if (status < 200 || status >= 300) {
      return {
        id: target.id,
        url: target.url,
        ok: false,
        status,
        ms,
        error: `HTTP ${status}`,
      };
    }

    const text = await res.text();
    if (!text || !text.trim()) {
      return {
        id: target.id,
        url: target.url,
        ok: false,
        status,
        ms,
        error: "Empty body",
      };
    }

    const contentError = validateBody(target.kind, text);
    if (contentError) {
      return {
        id: target.id,
        url: target.url,
        ok: false,
        status,
        ms,
        bytes: text.length,
        error: contentError,
      };
    }

    return {
      id: target.id,
      url: target.url,
      finalUrl: res.url || target.url,
      ok: true,
      status,
      ms,
      bytes: text.length,
    };
  } catch (err) {
    const ms = Date.now() - started;
    const timedOut = err?.name === "AbortError";
    return {
      id: target.id,
      url: target.url,
      ok: false,
      status: 0,
      ms,
      error: timedOut ? `Timeout after ${timeoutMs}ms` : err?.message || String(err),
    };
  }
}

async function checkTargetWithRetry(target, options) {
  const retries = Number(options.retries ?? DEFAULT_RETRIES);
  let last = await checkTarget(target, options);
  for (let attempt = 0; attempt < retries && !last.ok; attempt += 1) {
    await sleep(RETRY_DELAY_MS);
    last = await checkTarget(target, options);
    last.retried = true;
  }
  return last;
}

/**
 * @param {{
 *   timeoutMs?: number,
 *   retries?: number,
 *   targets?: CrawlTarget[],
 * }} [options]
 */
export async function checkAllCrawlEndpoints(options = {}) {
  const targets = options.targets || CRAWL_TARGETS;
  const results = [];
  for (const target of targets) {
    results.push(await checkTargetWithRetry(target, options));
  }
  const failed = results.filter((result) => !result.ok);
  return {
    ok: failed.length === 0,
    checkedAt: new Date().toISOString(),
    timeoutMs: Number(options.timeoutMs || DEFAULT_TIMEOUT_MS),
    results,
    failed,
  };
}

export function formatCrawlReport(report) {
  const lines = report.results.map((result) => {
    if (result.ok) {
      return `OK   ${result.url} (${result.status}, ${result.ms}ms, ${result.bytes} bytes)`;
    }
    return `FAIL ${result.url} — ${result.error} (${result.ms}ms)`;
  });
  lines.push("");
  lines.push(
    report.ok
      ? `All ${report.results.length} crawl endpoints OK.`
      : `${report.failed.length}/${report.results.length} crawl endpoint(s) failed.`
  );
  return lines.join("\n");
}
