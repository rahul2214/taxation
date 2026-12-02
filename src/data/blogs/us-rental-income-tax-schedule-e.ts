import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const rentalIncomeTaxScheduleEPost: BlogPost = {
  id: "97",
  slug: "us-rental-income-tax-schedule-e",
  title: "Rental Property Income Tax: A Schedule E Guide for US Landlords",
  excerpt: "Rental income is reported on Schedule E, where expenses and depreciation often turn positive cash flow into a tax loss. What counts as income, deductible expenses, repairs vs improvements, depreciation, the passive loss rules and what happens when you sell.",
  category: "Tax Deductions",
  tags: ["Rental Income", "Schedule E", "Landlords", "Depreciation", "Passive Activity Loss", "Real Estate"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "9 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-itemized-vs-standard-deduction",
    "crypto-capital-gains-tax-rules-2026",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Rental Property Income Tax: A Schedule E Guide",
    metaDescription: "How rental income is taxed on Schedule E: deductible expenses, repairs vs improvements, 27.5-year depreciation, the $25,000 passive loss rule and selling.",
    keywords: [
      "rental income tax",
      "schedule e",
      "rental property depreciation",
      "rental property tax deductions",
      "passive activity loss rental",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Rent, advance rent, fees and tenant-paid expenses are taxable income; security deposits you expect to return are not.",
    "Ordinary expenses (mortgage interest, property tax, insurance, repairs, management) are deductible, and the building is depreciated over 27.5 years for residential property.",
    "Rental losses are passive. Up to $25,000 can offset other income if you actively participate and your MAGI is under $100,000, phasing out by $150,000.",
    "When you sell, depreciation you were allowed to claim is taxed at up to 25%, even if you didn't claim it.",
  ],
  sources: [
    { label: "IRS: Publication 527, Residential Rental Property", url: "https://www.irs.gov/publications/p527" },
    { label: "IRS: Instructions for Schedule E", url: "https://www.irs.gov/instructions/i1040se" },
    { label: "IRS: Publication 925, Passive Activity and At-Risk Rules", url: "https://www.irs.gov/publications/p925" },
  ],
  content: {
    introduction: "Owning a rental property brings income, but also one of the most favorable sets of deductions in the tax code. Between mortgage interest, operating costs and depreciation, many landlords report a tax loss on a property that puts cash in their pocket. The rules about which expenses count, when losses can be used, and what happens on sale are where landlords most often go wrong.",
    sections: [
      {
        heading: "What counts as rental income",
        body: [
          "Rent received during the year, including advance rent for future months (taxable when received, even under a lease year that spans two tax years). Fees for late payment or lease cancellation. Expenses a tenant pays on your behalf, such as a repair bill deducted from rent, which are income and also deductible expenses. Property or services received instead of rent, at fair value.",
          "Security deposits aren't income if you intend to return them. If you keep part of a deposit because the tenant broke the lease or damaged the unit, it becomes income then.",
          "Short-term rentals: if you rent a home you also use personally for 14 days or fewer in the year, the rent isn't taxable at all. Larger personal use limits deductions to the rental share.",
        ],
      },
      {
        heading: "Deductible expenses",
        body: [
          "Mortgage interest on the rental, property taxes, insurance, utilities you pay, HOA fees, property management fees, advertising, legal and accounting fees, cleaning and maintenance, supplies, and travel to the property for management or repairs.",
          "Property taxes on a rental are deducted on Schedule E, not on Schedule A, so they aren't limited by the SALT cap that applies to personal state and local taxes; see our [itemizing guide](/blogs/us-itemized-vs-standard-deduction).",
          "Mortgage principal isn't deductible; it's paying down a loan. Your own labor isn't deductible either.",
        ],
      },
      {
        heading: "Repairs vs improvements",
        body: [
          "Repairs that keep the property in ordinary working condition, such as fixing a leak, repainting, or replacing a broken window pane, are deducted in the year paid.",
          "Improvements that better the property, restore it, or adapt it to a new use, such as a new roof, a kitchen remodel or new HVAC, are capitalized and depreciated. The IRS's de minimis safe harbor (up to $2,500 per item or invoice) and the small taxpayer safe harbor for buildings with an unadjusted basis of $1 million or less can let you deduct some of these items immediately if you elect them.",
        ],
        tip: "Keep invoices that describe the work done. Whether a cost is a repair or an improvement often comes down to the description: \"repair section of roof damaged in storm\" reads very differently from \"replace roof.\"",
      },
      {
        heading: "Depreciation",
        body: [
          "The cost of the building (not the land) is depreciated over 27.5 years for residential rental property, or 39 years for commercial property, starting when the property is ready and available for rent. A $330,000 purchase with $55,000 allocated to land gives a depreciable basis of $275,000, or $10,000 a year.",
          "Appliances, carpets and furniture have shorter lives (generally 5 or 7 years), and improvements are depreciated separately. Bonus depreciation can apply to those shorter-lived assets but not to the building itself.",
          "Depreciation is reported on Form 4562 and is effectively mandatory: when you sell, you're taxed on depreciation you were allowed to take whether you took it or not.",
        ],
      },
      {
        heading: "Passive loss rules",
        body: [
          "Rental activities are generally passive, so a rental loss can't offset wages or business income, with one important exception: if you actively participate (you make management decisions such as approving tenants and repairs), you can deduct up to $25,000 of rental losses against other income. The allowance phases out between $100,000 and $150,000 of modified AGI.",
          "Losses you can't use are suspended and carried forward, offsetting future rental income or becoming fully deductible when you sell the property.",
          "Real estate professionals who spend more than 750 hours a year and more than half their working time in real property businesses, and materially participate in their rentals, can treat rental losses as non-passive. The IRS scrutinizes these claims closely.",
        ],
      },
      {
        heading: "When you sell",
        body: [
          "Gain on a rental held more than a year is generally long-term capital gain, but the part equal to depreciation allowed is unrecaptured section 1250 gain, taxed at a maximum of 25%. The rest is taxed at the 0%, 15% or 20% capital gains rates (see our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026)), plus the 3.8% net investment income tax for higher earners. A 1031 exchange into another investment property can defer the gain. If the rental was once your main home, see the [home sale exclusion guide](/blogs/us-home-sale-capital-gains-exclusion).",
          "Rental income and losses are reported on Schedule E with your Form 1040; see our [individual return guide](/blogs/us-individual-tax-return-guide) for the full return.",
        ],
      },
    ],
    faq: [
      {
        question: "Is rental income taxed as ordinary income?",
        answer: "Yes. Net rental income after expenses and depreciation is taxed at your ordinary income rates. It isn't subject to self-employment tax for typical long-term rentals.",
      },
      {
        question: "How long do you depreciate a rental property?",
        answer: "Residential rental buildings are depreciated over 27.5 years and commercial buildings over 39 years. Land isn't depreciable.",
      },
      {
        question: "Can rental losses offset my salary?",
        answer: "Up to $25,000 a year if you actively participate and your modified AGI is $100,000 or less, phasing out completely at $150,000. Otherwise losses carry forward.",
      },
      {
        question: "Are property taxes on a rental limited by the SALT cap?",
        answer: "No. Property taxes on rental property are deducted on Schedule E as a rental expense and aren't subject to the SALT cap.",
      },
    ],
  },
};
