import Link from "next/link";
import { getToolPath, getWealthToolById } from "@/lib/wealthTools/toolRoutes";

/**
 * Cross-link related wealth calculators from service pages.
 */
export default function ScopeRelatedToolsLink({
  title = "Related wealth tools",
  description = "Illustrative calculators to frame planning questions before a research-led review.",
  toolIds = [],
}) {
  const tools = toolIds
    .map((id) => getWealthToolById(id))
    .filter(Boolean);

  if (!tools.length) return null;

  return (
    <section aria-label="Related wealth tools" className="bg-white py-10 md:py-12">
      <div className="mx-auto 2xl:max-w-[1340px] xl:max-w-[1170px] lg:max-w-[1004px] px-4">
        <div className="rounded-[20px] border border-[#E3ECF5] bg-[#F6FDFF] p-5 md:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#479AD2] mb-2">
            Planning calculators
          </p>
          <h2 className="text-lg md:text-xl font-semibold text-[#293C7D] mb-2">
            {title}
          </h2>
          <p className="text-sm md:text-base text-[#4D4D4D] leading-relaxed mb-5 max-w-[720px]">
            {description}
          </p>
          <ul className="flex flex-wrap gap-3 list-none m-0 p-0">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link
                  href={getToolPath(tool.id)}
                  className="inline-flex items-center rounded-xl border border-[#D6E4EE] bg-white px-4 py-2.5 text-sm font-semibold text-[#293C7D] hover:border-[#293C7D] transition-colors"
                >
                  {tool.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/wealth-tools"
                className="inline-flex items-center rounded-xl bg-[#293C7D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#232D63] transition-colors"
              >
                All wealth tools
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
