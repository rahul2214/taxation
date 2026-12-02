import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const businessInterestLimitation163jPost: BlogPost = {
  id: "111",
  slug: "us-business-interest-limitation-163j",
  title: "Business Interest Deduction Limit (Section 163(j)) Explained",
  excerpt: "Larger businesses can deduct business interest only up to 30% of adjusted taxable income. Who's exempt under the small business test ($32 million for 2026), how the 2025 tax law restored the more generous EBITDA-based calculation, the real estate election, and carryforwards.",
  category: "Small Business",
  tags: ["Section 163(j)", "Business Interest", "Interest Deduction", "Small Business Exemption", "Real Estate", "Carryforward"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-net-operating-loss",
    "us-cash-vs-accrual-accounting",
    "us-section-179-bonus-depreciation",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Section 163(j) Business Interest Limit Explained (2026)",
    metaDescription: "The Section 163(j) interest limit: the 30% of ATI cap, the $32 million small business exemption, EBITDA restored, real estate elections and carryforwards.",
    keywords: [
      "163(j) interest limitation",
      "business interest expense limitation",
      "section 163j small business exemption",
      "adjusted taxable income 163j",
      "real property trade or business election",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Deductible business interest is limited to business interest income, plus 30% of adjusted taxable income (ATI), plus floor plan financing interest.",
    "Businesses with average annual gross receipts of $32 million or less (for 2026) over the prior three years are exempt, unless they're tax shelters.",
    "From 2025, ATI is again calculated before depreciation and amortization (an EBITDA-style measure), which raises the limit for capital-intensive businesses.",
    "Disallowed interest carries forward indefinitely; real property and farming businesses can elect out in exchange for slower depreciation.",
  ],
  sources: [
    { label: "IRS: Questions and answers about the limitation on the deduction for business interest expense", url: "https://www.irs.gov/newsroom/questions-and-answers-about-the-limitation-on-the-deduction-for-business-interest-expense" },
    { label: "IRS: About Form 8990", url: "https://www.irs.gov/forms-pubs/about-form-8990" },
    { label: "Cornell LII: 26 U.S. Code § 163", url: "https://www.law.cornell.edu/uscode/text/26/163" },
  ],
  content: {
    introduction: "Since 2018, the tax code has capped how much business interest larger companies can deduct each year. Most small businesses are exempt, but growing companies, highly leveraged businesses and real estate investors can run into it, and owners of pass-throughs need to know how it flows to them. The 2025 tax law made the limit more generous again for many businesses.",
    sections: [
      {
        heading: "How the limit works",
        body: [
          "A business can deduct business interest expense up to the sum of: its business interest income; 30% of its adjusted taxable income (ATI); and its floor plan financing interest (for vehicle and equipment dealers).",
          "Example: a company with $2 million of ATI, no interest income and $800,000 of interest expense can deduct $600,000 (30% of $2 million). The other $200,000 carries forward.",
          "Interest from a business means interest on debt allocable to a trade or business, including interest an individual pays on loans to buy into a pass-through business. Investment interest and personal interest have separate rules.",
        ],
      },
      {
        heading: "The small business exemption",
        body: [
          "The limit doesn't apply to a taxpayer whose average annual gross receipts for the three prior tax years are $32 million or less for tax years beginning in 2026 ($31 million for 2025), the same test used for the [cash method](/blogs/us-cash-vs-accrual-accounting). Gross receipts of related businesses under common control are combined.",
          "Tax shelters can't use the exemption, and for this purpose a tax shelter includes some pass-through entities that allocate more than 35% of losses to owners who don't actively participate. That catches some real estate and investment partnerships that otherwise look small.",
        ],
      },
      {
        heading: "Adjusted taxable income after the 2025 law",
        body: [
          "ATI starts with taxable income and removes items such as business interest, NOL deductions and the QBI deduction. For 2018 to 2021, it also added back depreciation, amortization and depletion, so ATI resembled EBITDA. From 2022 to 2024, that add-back was gone, making ATI more like EBIT and the limit tighter.",
          "The One Big Beautiful Bill Act restored the depreciation and amortization add-back for tax years beginning after December 31, 2024. For businesses with heavy equipment or large [bonus depreciation](/blogs/us-section-179-bonus-depreciation) deductions, this can significantly increase deductible interest.",
          "The 2025 law also changed some details, such as how certain foreign income inclusions are treated and how capitalized interest is ordered, which mainly affect larger groups.",
        ],
        tip: "If you're near the gross receipts threshold, the limit can switch on as you grow. Model it before taking on significant new debt, especially in a year with large depreciation.",
      },
      {
        heading: "Real estate and farming elections",
        body: [
          "A real property trade or business (development, construction, rental, management, brokerage and similar) can make an irrevocable election out of the limit. In exchange, it must use the alternative depreciation system for nonresidential and residential rental property and qualified improvement property, which means longer lives and no bonus depreciation on those assets.",
          "Farming businesses can make a similar election. Whether it's worthwhile depends on how much interest would otherwise be disallowed compared with the depreciation given up.",
        ],
      },
      {
        heading: "Carryforwards and pass-throughs",
        body: [
          "Disallowed business interest carries forward indefinitely, and is treated as business interest in the next year, subject to that year's limit. It's separate from [net operating losses](/blogs/us-net-operating-loss).",
          "Partnerships apply the limit at the entity level; disallowed interest is allocated to partners as excess business interest expense and can only be used when that partnership allocates excess taxable income in later years. S corporations also apply it at the entity level, but carry forward disallowed interest at the entity.",
          "The limit is calculated on Form 8990, which affected businesses and certain owners must file.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the Section 163(j) limit?",
        answer: "Business interest expense is deductible only up to business interest income plus 30% of adjusted taxable income plus floor plan financing interest. The excess carries forward.",
      },
      {
        question: "Is my small business subject to 163(j)?",
        answer: "Probably not if your average annual gross receipts over the prior three years are $32 million or less (2026 threshold) and you're not a tax shelter.",
      },
      {
        question: "Did the 2025 tax law change 163(j)?",
        answer: "Yes. It restored the add-back of depreciation and amortization when calculating adjusted taxable income, for tax years beginning after 2024, increasing the deductible amount for many businesses.",
      },
      {
        question: "Can real estate businesses avoid the interest limit?",
        answer: "Yes, by electing out as a real property trade or business. The trade-off is using longer alternative depreciation system lives and losing bonus depreciation on certain property.",
      },
    ],
  },
};
