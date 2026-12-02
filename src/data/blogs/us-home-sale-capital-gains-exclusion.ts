import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const homeSaleCapitalGainsExclusionPost: BlogPost = {
  id: "113",
  slug: "us-home-sale-capital-gains-exclusion",
  title: "Selling Your Home: How the $250,000/$500,000 Capital Gains Exclusion Works",
  excerpt: "Most homeowners pay no tax when they sell their main home, thanks to the Section 121 exclusion. The ownership and use tests, how to work out your gain, partial exclusions after a short stay, rental and home office complications, and what to report.",
  category: "Tax Deductions",
  tags: ["Home Sale", "Capital Gains Exclusion", "Section 121", "Real Estate", "Cost Basis", "Homeowners"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "crypto-capital-gains-tax-rules-2026",
    "us-rental-income-tax-schedule-e",
    "us-home-office-deduction",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Home Sale Capital Gains Exclusion: $250,000/$500,000 Rules",
    metaDescription: "How the home sale exclusion works: the 2-of-5-year tests, calculating gain and basis, partial exclusions, rental and home office issues.",
    keywords: [
      "home sale capital gains exclusion",
      "section 121 exclusion",
      "capital gains on sale of home",
      "250000 home sale exclusion",
      "partial home sale exclusion",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "You can exclude up to $250,000 of gain on selling your main home ($500,000 for married couples filing jointly) if you owned and lived in it for at least two of the five years before the sale.",
    "Gain is the sale price minus selling costs and your adjusted basis: purchase price, closing costs and capital improvements.",
    "A partial exclusion is available if you move early because of a job change, health or certain unforeseen circumstances.",
    "Depreciation claimed for a home office or rental use is taxed on sale, and periods of rental use after 2008 can reduce the exclusion.",
  ],
  sources: [
    { label: "IRS: Publication 523, Selling Your Home", url: "https://www.irs.gov/publications/p523" },
    { label: "IRS: Topic no. 701, Sale of your home", url: "https://www.irs.gov/taxtopics/tc701" },
    { label: "Cornell LII: 26 U.S. Code § 121", url: "https://www.law.cornell.edu/uscode/text/26/121" },
  ],
  content: {
    introduction: "For most homeowners, selling a home is tax-free. Section 121 lets you exclude a large gain on your main home, and you can use it again every two years. But the exclusion amounts haven't changed since 1997, while home prices have risen a lot, so long-time owners in high-cost areas increasingly have gains above the limit. Knowing your basis and the rules matters more than it used to.",
    sections: [
      {
        heading: "The basic tests",
        body: [
          "Ownership test: you owned the home for at least two years (24 months) during the five years ending on the sale date.",
          "Use test: you lived in it as your main home for at least two years during the same five years. The two years don't have to be continuous, and they don't have to be the same two years as ownership.",
          "Look-back test: you haven't excluded gain on another home sale in the two years before this sale.",
          "Married couples get up to $500,000 if either spouse meets the ownership test, both meet the use test, and neither used the exclusion in the prior two years. A surviving spouse can still claim $500,000 if the sale is within two years of the spouse's death.",
        ],
      },
      {
        heading: "Working out your gain",
        body: [
          "Gain = amount realized minus adjusted basis. The amount realized is the sale price minus selling costs such as agent commissions, transfer taxes and legal fees.",
          "Adjusted basis starts with what you paid plus certain closing costs (title insurance, recording fees), then adds the cost of capital improvements: additions, a new roof, kitchen remodels, new HVAC, landscaping that adds value. Repairs and maintenance don't count. Basis is reduced by depreciation claimed and certain casualty losses or credits.",
          "Example: a couple bought for $400,000 in 2012, spent $120,000 on improvements, and sell in 2026 for $1,150,000 with $60,000 of selling costs. Amount realized: $1,090,000. Basis: $520,000. Gain: $570,000. They exclude $500,000 and pay long-term capital gains tax on $70,000.",
        ],
        tip: "Keep receipts for every improvement for as long as you own the home, plus a few years after the sale. Missing records for a $60,000 remodel could cost thousands in tax if your gain exceeds the exclusion.",
      },
      {
        heading: "Partial exclusions",
        body: [
          "If you don't meet the two-year tests because you sold early due to a change in place of employment (generally a new job at least 50 miles farther away), health reasons, or unforeseen circumstances such as divorce, death, job loss or multiple births, you can claim a reduced exclusion.",
          "The reduced amount is the maximum exclusion multiplied by the fraction of two years you met the tests. Someone single who lived in the home for 12 months before a qualifying job move can exclude up to $125,000.",
        ],
      },
      {
        heading: "Rentals, home offices and second homes",
        body: [
          "Depreciation: any depreciation claimed (or allowable) after May 6, 1997 for a home office or rental use can't be excluded; it's taxed at up to 25%. Using the simplified home office method avoids this; see our [home office guide](/blogs/us-home-office-deduction).",
          "Nonqualified use: if you rented out the home or used it as a second home after 2008, before making it your main home, the gain is partly taxable in proportion to that period. Rental use after you move out (within the five-year window) doesn't count as nonqualified use.",
          "Former rentals: converting a rental into your residence and then selling has these complications; see our [rental property guide](/blogs/us-rental-income-tax-schedule-e).",
          "A second home or vacation home doesn't qualify unless it becomes your main home and meets the tests.",
        ],
      },
      {
        heading: "Taxes on gain above the exclusion",
        body: [
          "Gain above the exclusion on a home held more than a year is a long-term capital gain, taxed at 0%, 15% or 20% depending on income; see our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026). The 3.8% net investment income tax can also apply to the taxable part for higher earners. Some states tax the gain too.",
          "Losses on selling a personal residence aren't deductible.",
        ],
      },
      {
        heading: "Reporting the sale",
        body: [
          "If your whole gain is excluded and you didn't receive a Form 1099-S, you generally don't need to report the sale. If you received a 1099-S, or part of the gain is taxable, report it on Form 8949 and Schedule D. Military, foreign service and intelligence personnel on qualified extended duty can suspend the five-year period for up to ten years.",
        ],
      },
    ],
    faq: [
      {
        question: "How much capital gain on a home sale is tax-free?",
        answer: "Up to $250,000 for single filers and $500,000 for married couples filing jointly, if you owned and lived in the home as your main residence for at least two of the five years before the sale.",
      },
      {
        question: "What if I lived in my home less than two years?",
        answer: "You may qualify for a partial exclusion if you moved because of a job change, health reasons or certain unforeseen circumstances.",
      },
      {
        question: "Do I have to report the sale of my home?",
        answer: "Not if the entire gain is excluded and you didn't receive Form 1099-S. Otherwise, report it on Form 8949 and Schedule D.",
      },
      {
        question: "Do home improvements reduce capital gains tax?",
        answer: "Yes. Capital improvements are added to your basis, reducing your gain. Routine repairs and maintenance don't count.",
      },
    ],
  },
};
