import { NextResponse } from "next/server";
import { checkAllCrawlEndpoints } from "@/lib/crawlHealth.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CACHE_MS = 20000;
let cache = { at: 0, report: null };

function json(report, status) {
  return NextResponse.json(
    {
      ok: report.ok,
      checkedAt: report.checkedAt,
      results: report.results,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

/**
 * Public health URL for UptimeRobot and similar monitors.
 * 200 = robots.txt, sitemap.xml, and home are readable.
 * 503 = timeout, 5xx, or invalid crawl file.
 */
export async function GET() {
  const now = Date.now();
  if (cache.report && now - cache.at < CACHE_MS) {
    return json(cache.report, cache.report.ok ? 200 : 503);
  }

  const report = await checkAllCrawlEndpoints({
    timeoutMs: 12000,
    retries: 1,
  });
  cache = { at: Date.now(), report };
  return json(report, report.ok ? 200 : 503);
}
