import { NextResponse } from "next/server";
import { TOOL_ID_TO_SLUG } from "@/lib/wealthTools/toolSlugs";

/**
 * 301 old hub query links (/wealth-tools?tool=fire) to canonical tool pages.
 */
export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname !== "/wealth-tools" && pathname !== "/wealth-tools/") {
    return NextResponse.next();
  }

  const tool = (searchParams.get("tool") || "").toLowerCase();
  const slug = TOOL_ID_TO_SLUG[tool];
  if (!slug) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = `/wealth-tools/${slug}`;
  destination.search = "";
  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: ["/wealth-tools", "/wealth-tools/"],
};
