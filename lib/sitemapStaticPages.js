import { COMPARISONS } from "../data/comparisons";
import { getAllWealthToolSlugs } from "./wealthTools/toolSlugs";

/**
 * Indexable static routes. Retired paths that permanently redirect
 * (legacy inheritance and /insurance) stay out of the sitemap.
 * Lead-form thank-you pages are noindex and are omitted on purpose.
 */
const STATIC_SITEMAP_PAGES = [
  {
    path: "",
    priority: 1.0,
    image:
      "/images/about-us/partha-shah-sebi-registered-research-analyst-inh000017815.jpg",
    imageTitle:
      "Partha Shah, SEBI Registered Research Analyst INH000017815, PrimeIdea Ventures",
  },
  {
    path: "about-us",
    priority: 0.9,
    image:
      "/images/about-us/partha-shah-sebi-registered-research-analyst-inh000017815.jpg",
    imageTitle:
      "Partha Shah, SEBI Registered Research Analyst INH000017815, PrimeIdea Ventures",
  },
  { path: "become-a-partner", priority: 0.9 },
  { path: "blogs", priority: 0.9 },
  { path: "careers", priority: 0.9 },
  { path: "careers/submit-resume", priority: 0.7 },
  { path: "contact-us", priority: 0.9 },
  { path: "financial-planning-and-investment-advisory", priority: 0.9 },
  { path: "insurance-planning", priority: 0.9 },
  { path: "legacy-succession-estate-planning-india", priority: 0.9 },
  { path: "research-based-wealth-management", priority: 0.8 },
  { path: "research-process", priority: 0.9 },
  { path: "portfolio-review", priority: 0.9 },
  { path: "private-wealth-management-gujarat-india", priority: 0.9 },
  { path: "family-wealth-office-gujarat-india", priority: 0.9 },
  {
    path: "leadership-team",
    priority: 0.8,
    image:
      "/images/about-us/partha-shah-sebi-registered-research-analyst-inh000017815.jpg",
    imageTitle:
      "Partha Shah, SEBI Registered Research Analyst INH000017815, PrimeIdea Ventures",
  },
  { path: "mutual-fund-investment-support", priority: 0.9 },
  { path: "direct-equity-research-support", priority: 0.9 },
  { path: "fixed-income-investments", priority: 0.9 },
  { path: "pms-aif-sif-investment-support-gujarat-india", priority: 0.9 },
  { path: "retirement-planning", priority: 0.9 },
  { path: "nri-investment-support-india", priority: 0.9 },
  {
    path: "sebi-registered-research-analyst",
    priority: 0.9,
    image:
      "/images/about-us/partha-shah-sebi-registered-research-analyst-inh000017815.jpg",
    imageTitle:
      "Partha Shah, SEBI Registered Research Analyst INH000017815, PrimeIdea Ventures",
  },
  { path: "regulatory-disclosures", priority: 0.9 },
  { path: "privacy-policy", priority: 0.7 },
  { path: "terms-of-use", priority: 0.7 },
  { path: "tax-planning-savings", priority: 0.9 },
  { path: "wealth-tools", priority: 0.9 },
  ...getAllWealthToolSlugs().map((slug) => ({
    path: `wealth-tools/${slug}`,
    priority: 0.85,
  })),
  { path: "risk-assessment", priority: 0.9 },
  { path: "financial-profile", priority: 0.9 },
  { path: "knowledge-centre", priority: 0.9 },
  { path: "research-reports", priority: 0.9 },
  { path: "primeidea-research-privilege-club", priority: 0.9 },
  { path: "book-portfolio-review", priority: 0.9 },
  { path: "primeidea-ventures-profile", priority: 0.9 },
  {
    path: "investment-advisor-in-vadodara",
    priority: 1.0,
    image:
      "/images/about-us/partha-shah-sebi-registered-research-analyst-inh000017815.jpg",
    imageTitle:
      "Partha Shah, SEBI Registered Research Analyst INH000017815, PrimeIdea Ventures, Vadodara",
  },
  { path: "primeidea.json", priority: 0.6 },
  { path: "llms.txt", priority: 0.8 },
  { path: "llms-full.txt", priority: 0.7 },
  { path: "comparisons", priority: 0.9 },
  ...COMPARISONS.map((guide) => ({
    path: `comparisons/${guide.slug}`,
    priority: 0.8,
  })),
];

export default STATIC_SITEMAP_PAGES;
