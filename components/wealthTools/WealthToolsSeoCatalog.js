import Link from "next/link";
import { WEALTH_TOOL_SEO } from "@/lib/wealthTools/toolSeoContent";
import { getToolPath } from "@/lib/wealthTools/toolRoutes";

/**
 * Server-rendered tool guides so crawlers and AI bots see real explanation
 * text without waiting for the client calculator Suspense boundary.
 */
export default function WealthToolsSeoCatalog() {
  return (
    <section
      id="wealth-tools-guides"
      aria-labelledby="wealth-tools-guides-heading"
      className="border-t border-[#D6E4EE] bg-white py-14 md:py-16"
    >
      <div className="mx-auto 2xl:max-w-[1340px] xl:max-w-[1170px] lg:max-w-[1004px] px-4">
        <header className="max-w-[720px] mb-10 md:mb-12">
          <p className="text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-[#479AD2] mb-3">
            Calculator guides
          </p>
          <h2
            id="wealth-tools-guides-heading"
            className="text-[26px] md:text-[32px] font-light text-[#2D2D2D] leading-[125%] mb-4"
          >
            What each{" "}
            <strong className="font-semibold">wealth tool</strong> answers
          </h2>
          <p className="text-base md:text-lg text-[#4D4D4D] leading-relaxed m-0">
            Free planning calculators for SIP growth, lumpsum value, retirement
            corpus, FIRE (financial independence), child education, insurance
            need, asset allocation, emergency funds, SWP, CAGR/XIRR, and EMI
            versus investment. Outputs are illustrative estimates only — not
            advice or guaranteed returns.
          </p>
        </header>

        <nav aria-label="Jump to a calculator guide" className="mb-10">
          <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
            {WEALTH_TOOL_SEO.map((tool) => (
              <li key={tool.id}>
                <a
                  href={`#tool-guide-${tool.id}`}
                  className="inline-flex rounded-full border border-[#D6E4EE] bg-[#F6FDFF] px-3 py-1.5 text-xs font-semibold text-[#293C7D] hover:border-[#293C7D]"
                >
                  {tool.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10 md:space-y-12">
          {WEALTH_TOOL_SEO.map((tool) => (
            <article
              key={tool.id}
              id={`tool-guide-${tool.id}`}
              className="scroll-mt-28 rounded-[24px] border border-[#D6E4EE] bg-[#F8FCFF] p-5 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-[#293C7D] mb-2">
                {tool.title}
              </h3>
              <p className="text-sm text-[#6B7C8A] mb-5 m-0">{tool.short}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                    What it does
                  </h4>
                  <p className="text-base text-[#4D4D4D] leading-relaxed m-0">
                    {tool.whatItDoes}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                    Who it is for
                  </h4>
                  <p className="text-base text-[#4D4D4D] leading-relaxed m-0">
                    {tool.whoFor}
                  </p>
                </div>
              </div>

              <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                Inputs explained
              </h4>
              <ul className="list-disc pl-5 mb-6 space-y-1.5 text-base text-[#4D4D4D]">
                {tool.inputs.map((input) => (
                  <li key={input.name}>
                    <strong className="font-semibold text-[#2D2D2D]">
                      {input.name}:
                    </strong>{" "}
                    {input.detail}
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-[#D0E0EC] bg-white p-4 md:p-5 mb-6">
                <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                  Worked example (₹)
                </h4>
                <p className="text-base text-[#4D4D4D] leading-relaxed mb-2">
                  <strong className="font-semibold text-[#2D2D2D]">Setup:</strong>{" "}
                  {tool.example.setup}
                </p>
                <p className="text-base text-[#4D4D4D] leading-relaxed m-0">
                  <strong className="font-semibold text-[#2D2D2D]">
                    Result:
                  </strong>{" "}
                  {tool.example.result}
                </p>
              </div>

              <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-3">
                FAQs
              </h4>
              <dl className="space-y-4 m-0">
                {tool.faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt className="text-base font-semibold text-[#2D2D2D] mb-1">
                      {faq.question}
                    </dt>
                    <dd className="text-base text-[#4D4D4D] leading-relaxed m-0">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 mb-0">
                <Link
                  href={getToolPath(tool.id)}
                  className="inline-flex text-sm font-semibold text-[#293C7D] underline-offset-2 hover:underline"
                >
                  Open interactive {tool.title}
                </Link>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
