import Link from "next/link";
import { enrichToolWithRoute } from "@/lib/wealthTools/toolRoutes";

/**
 * Server-rendered guide for one wealth tool (SEO / LLM visible without JS).
 */
export default function WealthToolGuide({ tool }) {
  if (!tool) return null;
  const routed = enrichToolWithRoute(tool);

  return (
    <section
      id={`tool-guide-${tool.id}`}
      aria-labelledby={`tool-guide-heading-${tool.id}`}
      className="border-t border-[#D6E4EE] bg-white py-14 md:py-16"
    >
      <div className="mx-auto 2xl:max-w-[1340px] xl:max-w-[1170px] lg:max-w-[1004px] px-4">
        <header className="max-w-[720px] mb-8">
          <p className="text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-[#479AD2] mb-3">
            Calculator guide
          </p>
          <h2
            id={`tool-guide-heading-${tool.id}`}
            className="text-[26px] md:text-[32px] font-light text-[#2D2D2D] leading-[125%] mb-4"
          >
            How to use the{" "}
            <strong className="font-semibold">{tool.title}</strong>
          </h2>
          <p className="text-base md:text-lg text-[#4D4D4D] leading-relaxed m-0">
            {tool.whatItDoes}
          </p>
        </header>

        <div className="rounded-[24px] border border-[#D6E4EE] bg-[#F8FCFF] p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                Who it is for
              </h3>
              <p className="text-base text-[#4D4D4D] leading-relaxed m-0">
                {tool.whoFor}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
                Canonical URL
              </h3>
              <p className="text-base text-[#4D4D4D] leading-relaxed m-0 break-all">
                <Link
                  href={routed.path}
                  className="font-semibold text-[#293C7D] underline-offset-2 hover:underline"
                >
                  {routed.url}
                </Link>
              </p>
            </div>
          </div>

          <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
            Inputs explained
          </h3>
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
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-2">
              Worked example (₹)
            </h3>
            <p className="text-base text-[#4D4D4D] leading-relaxed mb-2">
              <strong className="font-semibold text-[#2D2D2D]">Setup:</strong>{" "}
              {tool.example.setup}
            </p>
            <p className="text-base text-[#4D4D4D] leading-relaxed m-0">
              <strong className="font-semibold text-[#2D2D2D]">Result:</strong>{" "}
              {tool.example.result}
            </p>
          </div>

          <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#479AD2] mb-3">
            FAQs
          </h3>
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
        </div>
      </div>
    </section>
  );
}
