"use client";

import Link from "next/link";
import {
  CALCULATOR_MAP,
  WEALTH_TOOLS,
} from "@/components/wealthTools/wealthToolsContent";
import { getToolPath } from "@/lib/wealthTools/toolRoutes";

/**
 * Client-only interactive calculator for a single tool page.
 */
export default function SingleToolInteractive({ toolId }) {
  const ActiveCalculator = CALCULATOR_MAP[toolId];
  const activeTool =
    WEALTH_TOOLS.find((tool) => tool.id === toolId) || WEALTH_TOOLS[0];

  if (!ActiveCalculator) {
    return (
      <p className="py-16 text-center text-[#6B7C8A]">
        Calculator not available.{" "}
        <Link href="/wealth-tools" className="font-semibold text-[#293C7D]">
          Back to Wealth Tools
        </Link>
      </p>
    );
  }

  return (
    <section
      id="wealth-calculator"
      aria-label={`${activeTool.title} calculator`}
      className="relative overflow-hidden border-t border-[#D6E4EE] py-10 md:py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#E8F4FB_0%,_#F6FDFF_45%,_#EEF5FA_100%)]" />
      <div className="relative mx-auto 2xl:max-w-[1340px] xl:max-w-[1170px] lg:max-w-[1004px] px-4">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#479AD2] mb-2">
              Interactive calculator
            </p>
            <h2 className="text-[22px] md:text-[28px] font-light text-[#2D2D2D] m-0 leading-tight">
              Set your assumptions for{" "}
              <strong className="font-semibold">{activeTool.title}</strong>
            </h2>
          </div>
          <Link
            href="/wealth-tools"
            className="text-sm font-semibold text-[#293C7D] underline-offset-2 hover:underline shrink-0"
          >
            All wealth tools
          </Link>
        </div>

        <nav aria-label="Other calculators" className="mb-6">
          <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
            {WEALTH_TOOLS.map((tool) => {
              const isActive = tool.id === toolId;
              return (
                <li key={tool.id}>
                  <Link
                    href={getToolPath(tool.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#293C7D] bg-[#293C7D] text-white"
                        : "border-[#D6E4EE] bg-white text-[#293C7D] hover:border-[#293C7D]"
                    }`}
                  >
                    {tool.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="max-w-[920px]">
          <ActiveCalculator />
        </div>
      </div>
    </section>
  );
}
