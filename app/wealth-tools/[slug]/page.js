import BannerSection from "@/components/bannerSection";
import Footer from "@/components/footer";
import SingleToolInteractive from "@/components/wealthTools/SingleToolInteractive";
import WealthToolGuide from "@/components/wealthTools/WealthToolGuide";
import ScopeBreadcrumbs from "@/components/scope/ScopeBreadcrumbs";
import ScopeDisclaimerBar from "@/components/scope/ScopeDisclaimerBar";
import ScopeFaqsSection from "@/components/scope/ScopeFaqsSection";
import ScopePageMetaStrip from "@/components/scope/ScopePageMetaStrip";
import ScopePageJsonLd, {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/components/scope/ScopePageJsonLd";
import {
  enrichToolWithRoute,
  getAllWealthToolSlugs,
  getWealthToolBySlug,
} from "@/lib/wealthTools/toolRoutes";
import {
  CalculatorIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllWealthToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getWealthToolBySlug(slug);
  if (!tool) {
    return { title: "Wealth tool not found" };
  }

  const routed = enrichToolWithRoute(tool);
  const description = `${tool.whatItDoes} Illustrative estimates only — not investment advice.`;

  return {
    title: tool.title,
    description,
    keywords: `${tool.title}, ${tool.short}, wealth calculator India, PrimeIdea Ventures`,
    author: "Partha Shah",
    robots: "index, follow",
    openGraph: {
      type: "website",
      locale: "en_IE",
      url: routed.url,
      site_name: "PrimeIdea Ventures",
      title: `${tool.title} | PrimeIdea Ventures`,
      description,
    },
    twitter: {
      handle: "@primeidea",
      site: "@primeidea",
      cardType: "summary_large_image",
    },
    alternates: {
      canonical: routed.url,
      languages: {
        "en-US": routed.url,
      },
    },
  };
}

export default async function WealthToolPage({ params }) {
  const { slug } = await params;
  const tool = getWealthToolBySlug(slug);
  if (!tool) notFound();

  const routed = enrichToolWithRoute(tool);
  const faqs = tool.faqs.map((faq) => ({
    ...faq,
    plainText: faq.answer,
  }));

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.whatItDoes,
    url: routed.url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    provider: {
      "@type": "FinancialService",
      name: "PrimeIdea Ventures",
      url: "https://www.primeidea.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    },
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Wealth Tools", url: "/wealth-tools" },
    { name: tool.title, url: routed.path },
  ]);
  const faqSchema = buildFaqJsonLd(faqs);

  return (
    <div className="bg-[#F6FDFF]">
      <ScopePageJsonLd data={[webAppSchema, breadcrumbSchema, faqSchema]} />

      <BannerSection
        mainBannerImage="/images/home/banner.png"
        bannerRightImg="/images/home/banner-right.png"
        mainTitle={tool.title}
        mainSubTitle={tool.whatItDoes}
        mainDisclaimer="Outputs are illustrative estimates only. "
        mainLinkTitle="Book Portfolio Review"
        mainLink="/portfolio-review"
        usePrimaryAsLink={true}
        formTitle="Book Portfolio Review"
        secondaryLinkTitle="All Wealth Tools"
        secondaryLink="/wealth-tools"
      />

      <ScopePageMetaStrip
        stats={[
          { label: "Tool type", value: "Planning calculator", Icon: CalculatorIcon },
          { label: "Purpose", value: "Illustrative estimates", Icon: LightBulbIcon },
        ]}
        disclaimer="Calculator outputs depend on your assumptions and do not constitute advice or guaranteed returns. Investments in the securities market are subject to market risks. "
      />

      <ScopeBreadcrumbs
        items={[
          { label: "Wealth Tools", href: "/wealth-tools" },
          { label: tool.title },
        ]}
      />

      <SingleToolInteractive toolId={tool.id} />

      <WealthToolGuide tool={tool} />

      <ScopeFaqsSection
        title={`${tool.title} — Frequently Asked Questions`}
        description="Educational answers only. Results are illustrative and not investment advice."
        faqs={faqs}
      />

      <ScopeDisclaimerBar ctaHref="/portfolio-review" ctaLabel="Book Portfolio Review">
        {tool.title} provides illustrative estimates only. Investments in the securities
        market are subject to market risks. PrimeIdea Ventures does not guarantee returns,
        corpus size, insurance adequacy, or withdrawal sustainability. Investors should
        verify registration independently and read all scheme-related documents carefully
        before investing.
      </ScopeDisclaimerBar>

      <Footer />
    </div>
  );
}
