/**
 * Lightweight uptime check for crawl-critical URLs.
 * Fails (exit 1) on timeout, 5xx/4xx, unexpected redirects, or invalid robots.txt.
 *
 * Usage:
 *   node scripts/check-crawl-endpoints.mjs
 *   CHECK_TIMEOUT_MS=15000 CHECK_RETRIES=1 node scripts/check-crawl-endpoints.mjs
 */

import {
  checkAllCrawlEndpoints,
  formatCrawlReport,
} from "../lib/crawlHealth.mjs";

const timeoutMs = Number(process.env.CHECK_TIMEOUT_MS || 15000);
const retries = Number(process.env.CHECK_RETRIES || 1);

const report = await checkAllCrawlEndpoints({ timeoutMs, retries });
const output = formatCrawlReport(report);

if (report.ok) {
  console.log(output);
} else {
  console.error(output);
}

const webhook = process.env.CRAWL_ALERT_WEBHOOK;
if (!report.ok && webhook) {
  try {
    const webhookRes = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: `PrimeIdea crawl monitor failed\n${output}`,
        ok: false,
        checkedAt: report.checkedAt,
        failed: report.failed,
      }),
    });
    if (!webhookRes.ok) {
      console.error(`Alert webhook HTTP ${webhookRes.status}`);
    }
  } catch (err) {
    console.error(`Alert webhook failed: ${err?.message || err}`);
  }
}

if (!report.ok) {
  process.exit(1);
}
