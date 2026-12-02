import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const section179BonusDepreciationPost: BlogPost = {
  id: "49",
  slug: "us-section-179-bonus-depreciation",
  title: "Section 179 and Bonus Depreciation: Writing Off Equipment and Vehicles",
  excerpt: "For 2026, businesses can usually write off equipment in the year they buy it: Section 179 up to $2,560,000 and 100% bonus depreciation, now permanent. How each works, how they differ, vehicle limits and when spreading deductions out is smarter.",
  category: "Small Business",
  tags: ["Section 179", "Bonus Depreciation", "Depreciation", "Equipment", "Business Vehicles", "De Minimis Safe Harbor"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-business-vehicle-deduction",
    "us-small-business-tax-guide",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Section 179 vs Bonus Depreciation (2026 Limits)",
    metaDescription: "Section 179 ($2,560,000 for 2026) vs 100% bonus depreciation, now permanent: how each works, vehicle limits and when to spread deductions out.",
    keywords: [
      "section 179 deduction",
      "bonus depreciation 2026",
      "section 179 vs bonus depreciation",
      "equipment write off",
      "section 179 vehicle",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The 2026 Section 179 limit is $2,560,000, reduced dollar for dollar once qualifying purchases exceed $4,090,000.",
    "100% bonus depreciation is permanent for qualifying property acquired and placed in service after January 19, 2025.",
    "Section 179 can't create a loss; bonus depreciation can. Section 179 lets you pick assets; bonus applies by asset class unless you elect out.",
    "Small items up to $2,500 each can simply be expensed under the de minimis safe harbor.",
  ],
  sources: [
    { label: "IRS Publication 946: How to Depreciate Property", url: "https://www.irs.gov/publications/p946" },
    { label: "IRS: About Form 4562, Depreciation and Amortization", url: "https://www.irs.gov/forms-pubs/about-form-4562" },
    { label: "IRS Revenue Procedure 2025-32 (2026 Section 179 limits)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS: Tangible property final regulations (de minimis safe harbor)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations" },
  ],
  content: {
    introduction: "Normally the cost of equipment, machinery or furniture is deducted gradually over several years as depreciation. Two rules let most small businesses deduct the whole cost in the year of purchase instead: Section 179 expensing and bonus depreciation. The 2025 tax law made 100% bonus depreciation permanent and raised the Section 179 limits, so for 2026 almost any small business can write off its equipment immediately. The question is whether it should.",
    sections: [
      {
        heading: "Section 179: choose what to expense",
        body: [
          "Section 179 lets you elect to deduct the cost of qualifying property in the year it's placed in service. For 2026 the maximum is $2,560,000, reduced dollar for dollar once total qualifying purchases exceed $4,090,000.",
          "Qualifying property includes machinery, equipment, computers, software, office furniture, vehicles (subject to limits) and certain improvements to the interior of commercial buildings, roofs, HVAC, fire protection and security systems. The property must be used more than 50% for business.",
          "Two features make Section 179 flexible and limited: you choose which assets and how much to expense, but the deduction can't exceed your business taxable income for the year. Unused amounts carry forward.",
        ],
      },
      {
        heading: "Bonus depreciation: 100% and permanent",
        body: [
          "Bonus depreciation lets you deduct a percentage of the cost of qualifying new or used property in the first year. The One Big Beautiful Bill Act restored 100% bonus depreciation permanently for property acquired and placed in service after January 19, 2025, ending the planned phase-down.",
          "Bonus depreciation has no dollar cap and no taxable-income limit, so it can create or increase a net operating loss. It applies automatically to all property in a class (for example, all 5-year property) unless you elect out for that class.",
        ],
        tip: "Order matters: Section 179 is applied first, then bonus depreciation, then regular depreciation on anything left. Using them together gives control over exactly how much is deducted this year.",
      },
      {
        heading: "Vehicles",
        body: [
          "Passenger cars and light trucks and vans are subject to annual depreciation caps, even with bonus depreciation, so you can't write off the full cost of most cars in the first year.",
          "SUVs, pickups and vans with a gross vehicle weight rating over 6,000 pounds aren't subject to those caps. Heavy SUVs have a separate, lower Section 179 limit, but bonus depreciation can cover the rest. Pickups with a full-size cargo bed and vans that seat more than nine behind the driver can often be fully expensed. In every case the deduction is limited to the business-use percentage, which must be more than 50%. See [standard mileage vs actual expenses](/blogs/us-business-vehicle-deduction).",
        ],
      },
      {
        heading: "Small purchases: the de minimis safe harbor",
        body: [
          "Businesses without audited financial statements can elect to expense items costing up to $2,500 each (per invoice or per item) without depreciating them at all. Make the election with your return each year and apply it consistently in your books. It's the simplest route for laptops, phones and small equipment.",
        ],
      },
      {
        heading: "When not to take it all at once",
        body: [
          "A big first-year deduction is worth most when your tax rate is high. If this year's income is low and you expect higher income later, spreading depreciation over several years can save more in total.",
          "Other reasons to hold back: if you sell the asset for more than its depreciated value, the deduction is recaptured and taxed as ordinary income; if business use falls to 50% or less, Section 179 is recaptured; a large deduction can reduce your QBI deduction; and some states, such as California, don't follow federal bonus depreciation, so the state deduction comes slowly.",
          "Plan purchases before year-end, keep invoices and placed-in-service dates, and report the deduction on Form 4562. For the wider picture, see our [small business tax guide](/blogs/us-small-business-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the Section 179 limit for 2026?",
        answer: "$2,560,000, reduced dollar for dollar once qualifying purchases for the year exceed $4,090,000.",
      },
      {
        question: "Is bonus depreciation 100% in 2026?",
        answer: "Yes. The One Big Beautiful Bill Act made 100% bonus depreciation permanent for qualifying property acquired and placed in service after January 19, 2025.",
      },
      {
        question: "What's the difference between Section 179 and bonus depreciation?",
        answer: "Section 179 is elected asset by asset, has a dollar cap and can't exceed business income. Bonus depreciation applies to whole classes of property, has no cap and can create a loss.",
      },
      {
        question: "Can I write off a vehicle with Section 179?",
        answer: "Partly. Passenger cars are subject to annual depreciation caps. Vehicles over 6,000 pounds gross vehicle weight avoid those caps, though heavy SUVs have a lower Section 179 limit. Business use must exceed 50%.",
      },
    ],
  },
};
