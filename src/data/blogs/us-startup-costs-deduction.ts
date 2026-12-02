import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const startupCostsDeductionPost: BlogPost = {
  id: "70",
  slug: "us-startup-costs-deduction",
  title: "Startup Costs Deduction: What You Can Write Off Before You Open",
  excerpt: "Money spent before a business opens isn't deducted like normal expenses. How the $5,000 startup and organizational cost deductions work, what counts, what doesn't, how the rest is amortized, and what happens if the business never launches.",
  category: "Tax Deductions",
  tags: ["Startup Costs", "Organizational Costs", "New Business", "Amortization", "Section 195", "Small Business Deductions"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-tax-guide",
    "us-section-179-bonus-depreciation",
    "us-ein-business-tax-setup",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Startup Costs Deduction: What You Can Write Off",
    metaDescription: "How startup and organizational cost deductions work: the $5,000 limits, the $50,000 phase-out, 180-month amortization and what counts.",
    keywords: [
      "startup costs deduction",
      "business startup costs tax deduction",
      "organizational costs deduction",
      "section 195 startup costs",
      "deduct expenses before business opens",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Costs to investigate or create a business before it starts are startup costs, not regular deductible expenses.",
    "In the year the business starts, you can deduct up to $5,000 of startup costs and $5,000 of organizational costs, each reduced dollar for dollar once those costs pass $50,000.",
    "Remaining costs are amortized evenly over 180 months (15 years).",
    "Equipment bought before opening is depreciated, not treated as a startup cost, once the business begins.",
  ],
  sources: [
    { label: "IRS: Publication 334, Tax Guide for Small Business", url: "https://www.irs.gov/publications/p334" },
    { label: "IRS: Publication 583, Starting a Business and Keeping Records", url: "https://www.irs.gov/publications/p583" },
    { label: "IRS: Instructions for Form 4562", url: "https://www.irs.gov/instructions/i4562" },
  ],
  content: {
    introduction: "Before a business earns its first dollar, it usually spends money: market research, a lawyer to form the LLC, a website, travel to meet suppliers, training. Those costs are real, but the tax code treats them differently from expenses once you're open. Some can be deducted right away, the rest are spread over 15 years, and a few aren't startup costs at all. Getting the categories right can make a meaningful difference in your first-year return.",
    sections: [
      {
        heading: "What counts as a startup cost",
        body: [
          "Startup costs are amounts paid to investigate creating or acquiring a business, or to create an active business, before it begins operating, that would be deductible if the business were already running. Examples: market surveys and feasibility studies, advertising for the opening, wages paid to train employees before opening, travel to find suppliers or customers, and consultant fees.",
          "Organizational costs are a separate category for corporations and partnerships (including LLCs taxed as partnerships): state filing fees, legal fees for drafting the operating agreement or charter, and organizational meetings.",
          "Not startup costs: interest, taxes, and research and experimental costs (each have their own rules); the cost of buying assets such as equipment, which are depreciated once the business starts; and costs of selling ownership interests, such as fees to raise capital.",
        ],
      },
      {
        heading: "The deduction in the first year",
        body: [
          "In the year the business begins active operations, you can deduct up to $5,000 of startup costs. If total startup costs exceed $50,000, the $5,000 is reduced dollar for dollar, so at $55,000 or more there's no immediate deduction.",
          "The same $5,000 limit and $50,000 phase-out apply separately to organizational costs.",
          "Whatever isn't deducted immediately is amortized in equal monthly amounts over 180 months, starting with the month the business begins.",
          "Example: $12,000 of startup costs, business opening on July 1. Deduct $5,000 immediately, then amortize $7,000 over 180 months: about $38.89 a month, or $233 for the six months in the first year. First-year total: about $5,233.",
        ],
        tip: "The election is automatic: you're treated as electing simply by deducting the costs on your return for the year the business starts. If you'd rather capitalize everything instead, you must make that choice on a timely filed return.",
      },
      {
        heading: "When does the business begin?",
        body: [
          "The deduction is tied to the date the business starts active operations, meaning it's ready to provide goods or services, not when it makes its first sale or forms the LLC. A consultant who has a website, business cards and is actively seeking clients has generally started; someone still deciding whether to launch has not.",
          "Expenses after that date are ordinary business expenses, deductible in full on [Schedule C](/blogs/us-schedule-c-guide) or the entity's return.",
        ],
      },
      {
        heading: "Equipment and other assets",
        body: [
          "A laptop, furniture or a vehicle bought before you open isn't a startup cost. It's a business asset placed in service when the business starts, eligible for depreciation, [Section 179 or bonus depreciation](/blogs/us-section-179-bonus-depreciation). In many cases that means it can be written off in the first year anyway.",
        ],
      },
      {
        heading: "If the business never launches",
        body: [
          "Costs of investigating a business you decided not to pursue are generally personal and not deductible if you never got past the general search stage. Costs of trying to start or buy a specific business that fell through can be deductible as a capital loss.",
          "If a business closes before the 180-month amortization period ends, the remaining unamortized startup and organizational costs can generally be deducted as a loss in the final year.",
        ],
      },
      {
        heading: "Reporting",
        body: [
          "Amortization of startup and organizational costs is reported on Form 4562, Part VI, and the result is carried to Schedule C or the business return. Keep records showing what each cost was, when it was paid, and the date the business began.",
          "For setting up the rest of your new business's taxes, see our guides to [getting an EIN](/blogs/us-ein-business-tax-setup) and [small business taxes](/blogs/us-small-business-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "How much in startup costs can I deduct?",
        answer: "Up to $5,000 in the year the business starts, reduced dollar for dollar once total startup costs exceed $50,000. The rest is amortized over 180 months. Organizational costs have a separate $5,000 limit.",
      },
      {
        question: "Can I deduct expenses before my business opens?",
        answer: "Not as ordinary expenses. They're startup costs, partly deductible in the year the business begins and the rest amortized over 15 years.",
      },
      {
        question: "Is equipment bought before opening a startup cost?",
        answer: "No. It's a business asset depreciated once the business begins, and may qualify for Section 179 or bonus depreciation.",
      },
      {
        question: "What if my business never opens?",
        answer: "General investigation costs are usually not deductible. Costs of trying to start or acquire a specific business may be deductible as a capital loss.",
      },
    ],
  },
};
