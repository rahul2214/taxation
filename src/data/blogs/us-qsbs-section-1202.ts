import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const qsbsSection1202Post: BlogPost = {
  id: "74",
  slug: "us-qsbs-section-1202",
  title: "QSBS (Section 1202): Tax-Free Gains for Startup Founders",
  excerpt: "Qualified small business stock can make millions of dollars of gain on a startup sale tax-free. The requirements, the 2025 changes (tiered exclusion after three years, a $15 million cap, a $75 million asset test), and how founders protect eligibility.",
  category: "Crypto & Investments",
  tags: ["QSBS", "Section 1202", "Startups", "Founders", "Capital Gains", "C Corporation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "9 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-convert-llc-to-c-corp",
    "us-c-corporation-taxes",
    "crypto-capital-gains-tax-rules-2026",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "QSBS Section 1202: Tax-Free Gains for Startup Founders",
    metaDescription: "How QSBS works after the 2025 changes: 50%, 75% and 100% exclusions, the $15 million cap, the $75 million asset test, eligibility rules and founder tips.",
    keywords: [
      "qsbs",
      "section 1202",
      "qualified small business stock",
      "qsbs exclusion",
      "qsbs requirements",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Section 1202 lets individuals exclude gain on qualified small business stock held long enough, subject to a per-company cap.",
    "For stock acquired after July 4, 2025, the exclusion is 50% after three years, 75% after four and 100% after five, with a cap of the greater of $15 million or 10 times basis.",
    "The company must be a domestic C corporation with gross assets of no more than $75 million when the stock is issued (for post-July 4, 2025 stock), in a qualifying active business.",
    "Stock acquired on or before July 4, 2025 keeps the old rules: 100% exclusion after more than five years and a $10 million cap.",
  ],
  sources: [
    { label: "IRS: Instructions for Schedule D (Form 1040), section 1202 exclusion", url: "https://www.irs.gov/instructions/i1040sd" },
    { label: "Cornell LII: 26 U.S. Code § 1202", url: "https://www.law.cornell.edu/uscode/text/26/1202" },
    { label: "Greenberg Traurig: QSBS regime expanded under the One Big Beautiful Bill Act", url: "https://www.gtlaw.com/en/insights/2025/7/qualified-small-business-stock-qsbs-regime-expanded-under-one-big-beautiful-bill-act" },
  ],
  content: {
    introduction: "For founders, early employees and angel investors, Section 1202 can be the most valuable provision in the tax code. If stock in a qualifying startup is held long enough, gain on its sale can be excluded from federal income tax entirely, up to millions of dollars per company. The 2025 tax law made the benefit larger and more flexible for new stock. But the rules are strict, and many companies lose eligibility through avoidable mistakes.",
    sections: [
      {
        heading: "How the exclusion works",
        body: [
          "Non-corporate shareholders (individuals, and trusts and estates) who sell qualified small business stock can exclude a percentage of the gain. Excluded gain isn't subject to regular income tax, the 3.8% net investment income tax, or the alternative minimum tax.",
          "For stock acquired after July 4, 2025, the exclusion is tiered by holding period: 50% of the gain after at least three years, 75% after four years and 100% after five years. The non-excluded part of gain under the 50% and 75% tiers is taxed at a 28% rate.",
          "For stock acquired on or before July 4, 2025, the earlier rules continue: generally a 100% exclusion for stock acquired after September 27, 2010 and held more than five years, with no partial exclusion for shorter holding periods.",
        ],
      },
      {
        heading: "The cap",
        body: [
          "The excluded gain per company is limited to the greater of a dollar cap or 10 times the shareholder's basis in the stock sold that year.",
          "For stock acquired after July 4, 2025, the dollar cap is $15 million ($7.5 million for married filing separately), indexed for inflation starting in 2027. For older stock, it's $10 million. The cap applies per taxpayer per issuer, which is why some founders gift stock to family members or non-grantor trusts to multiply caps, a strategy that needs careful planning.",
        ],
      },
      {
        heading: "Company requirements",
        body: [
          "Domestic C corporation: the issuer must be a US C corporation when the stock is issued and for substantially all of the holding period. LLC and S corporation interests don't qualify; see [converting an LLC to a C corp](/blogs/us-convert-llc-to-c-corp).",
          "Gross asset test: the corporation's aggregate gross assets (cash plus the tax basis of other assets) must not have exceeded the limit at any time before, and immediately after, the stock is issued. The limit is $75 million for stock issued after July 4, 2025 (indexed after 2026) and $50 million for earlier stock. A large funding round can push the company over the line for later issuances.",
          "Active business test: during substantially all of the holding period, at least 80% of the corporation's assets must be used in a qualified trade or business. Excluded fields include health, law, engineering, architecture, accounting, actuarial science, performing arts, consulting, athletics, financial services and brokerage, any business whose principal asset is the reputation or skill of its employees, banking, insurance, financing, investing, farming, mining and extraction, and hotels and restaurants. Most technology and product companies qualify.",
        ],
      },
      {
        heading: "Shareholder requirements",
        body: [
          "Original issuance: the shareholder must acquire the stock directly from the corporation, in exchange for money, property or services, not buy it from another shareholder. Stock from exercising options counts, with the holding period starting at exercise.",
          "Redemptions: significant stock buybacks by the company around the time of issuance can disqualify stock. Plan repurchases with this in mind.",
          "Holding period: founders who file a Section 83(b) election on restricted stock start the clock at the grant; without it, it starts as shares vest.",
        ],
        tip: "Ask the company for a QSBS representation or a gross-asset statement at each issuance and keep it with your stock records. Proving eligibility years later is much harder without contemporaneous records.",
      },
      {
        heading: "Selling early: Section 1045 rollover",
        body: [
          "If you sell QSBS held for more than six months but before reaching the exclusion, Section 1045 lets you defer the gain by reinvesting the proceeds in other qualified small business stock within 60 days. The holding period carries over to the new stock.",
        ],
      },
      {
        heading: "Reporting and state tax",
        body: [
          "The sale is reported on Form 8949 and Schedule D, with the exclusion shown as an adjustment. Keep the documentation supporting each requirement. For the wider picture of an exit, see [selling your small business](/blogs/us-selling-a-business-taxes).",
          "Most states follow the federal exclusion, but some don't. California, for example, doesn't conform, so California residents pay state tax on QSBS gain. Investors in other kinds of assets can compare with the ordinary rules in our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026).",
        ],
      },
    ],
    faq: [
      {
        question: "How much gain can QSBS exclude?",
        answer: "For stock acquired after July 4, 2025, up to the greater of $15 million or 10 times your basis, per company. For older stock, the cap is the greater of $10 million or 10 times basis.",
      },
      {
        question: "How long must I hold QSBS?",
        answer: "For stock acquired after July 4, 2025: at least three years for a 50% exclusion, four for 75% and five for 100%. Older stock must be held more than five years.",
      },
      {
        question: "Does LLC or S corp stock qualify for QSBS?",
        answer: "No. Only stock in a domestic C corporation qualifies. An LLC that converts to a C corporation can issue qualifying stock from the conversion date.",
      },
      {
        question: "Which businesses don't qualify for QSBS?",
        answer: "Excluded fields include health, law, accounting, consulting, financial services, banking, insurance, farming, mining, hotels and restaurants, and businesses that rely mainly on employees' reputation or skill.",
      },
    ],
  },
};
