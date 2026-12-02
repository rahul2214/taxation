import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const sellingABusinessTaxesPost: BlogPost = {
  id: "112",
  slug: "us-selling-a-business-taxes",
  title: "Selling Your Small Business: How the Sale Is Taxed and How to Plan",
  excerpt: "How much of a business sale you keep depends heavily on the deal's structure. Asset vs stock sales, how the price is allocated and why it matters, depreciation recapture, installment sales and earnouts, QSBS, and the planning that pays off before you sign.",
  category: "Small Business",
  tags: ["Selling a Business", "Asset Sale", "Stock Sale", "Form 8594", "Capital Gains", "Exit Planning"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "9 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-qsbs-section-1202",
    "crypto-capital-gains-tax-rules-2026",
    "us-c-corporation-taxes",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Selling Your Small Business: How the Sale Is Taxed",
    metaDescription: "How selling a small business is taxed: asset vs stock sales, purchase price allocation on Form 8594, recapture, installment sales, earnouts and QSBS.",
    keywords: [
      "selling a business taxes",
      "asset sale vs stock sale",
      "purchase price allocation form 8594",
      "installment sale business",
      "tax on sale of business",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Buyers usually prefer asset purchases (for higher depreciable basis); sellers usually prefer selling stock or ownership interests (for capital gain treatment).",
    "In an asset sale, the price is allocated across asset classes on Form 8594. Goodwill gets capital gain treatment, while depreciation recapture and inventory are taxed as ordinary income.",
    "C corporations selling assets face two levels of tax; S corporations and LLCs generally face one.",
    "Installment sales, QSBS, and planning the allocation and timing well before closing can reduce the tax substantially.",
  ],
  sources: [
    { label: "IRS: Sale of a business", url: "https://www.irs.gov/businesses/small-businesses-self-employed/sale-of-a-business" },
    { label: "IRS: Instructions for Form 8594", url: "https://www.irs.gov/instructions/i8594" },
    { label: "IRS: Publication 537, Installment Sales", url: "https://www.irs.gov/publications/p537" },
    { label: "IRS: Publication 544, Sales and Other Dispositions of Assets", url: "https://www.irs.gov/publications/p544" },
  ],
  content: {
    introduction: "For many owners, selling their business is the largest financial transaction of their lives. The headline price is only part of the story; the after-tax amount depends on whether the buyer purchases assets or ownership, how the price is divided among the assets, how and when it's paid, and the type of entity. Most of these are negotiated in the letter of intent, which is why tax planning needs to start before you agree a deal.",
    sections: [
      {
        heading: "Asset sale vs stock sale",
        body: [
          "Asset sale: the buyer purchases the business's assets (equipment, inventory, customer lists, goodwill) and usually takes on only chosen liabilities. The buyer gets a new, stepped-up basis to depreciate and amortize, including goodwill over 15 years, so buyers prefer this structure.",
          "Stock or membership interest sale: the buyer purchases the owner's shares or LLC interests, taking over the entity with all its history and liabilities. Sellers generally prefer this, because the gain is usually all long-term capital gain.",
          "Single-member LLCs and partnerships are treated as selling assets for tax even when interests are sold. S corporations can sometimes give the buyer asset treatment in a stock sale through a Section 338(h)(10) or 336(e) election, or an F reorganization, often with a higher price to compensate the seller.",
        ],
      },
      {
        heading: "How the price is allocated",
        body: [
          "In an asset sale, buyer and seller allocate the price across seven classes in order: cash, marketable securities, receivables, inventory, equipment and real estate, intangibles like non-competes and licenses, and finally goodwill and going concern value. Both sides report the allocation on Form 8594 and should use the same figures.",
          "The allocation determines the tax character: Inventory and receivables (for cash-method sellers) are ordinary income. Equipment produces ordinary income up to past depreciation (Section 1245 recapture), which is often most of its value after bonus depreciation, and capital gain above that. Real estate gain is capital gain, with depreciation taxed at up to 25%. Goodwill held long-term is capital gain. Payments for a non-compete are ordinary income to the seller.",
          "Buyers and sellers have opposing interests: buyers want more allocated to quickly deductible assets, sellers to goodwill. Negotiate the allocation as part of the price.",
        ],
        tip: "If you've taken large Section 179 or bonus depreciation deductions on equipment, much of the equipment's sale price will be taxed as ordinary income. Know your recapture exposure before agreeing on a price and allocation.",
      },
      {
        heading: "Entity type matters",
        body: [
          "C corporations: selling assets means corporate tax at 21% on the gain, then shareholder tax on the liquidation proceeds, a combined rate that can approach 40%. Selling stock avoids the corporate level. For founders, [QSBS](/blogs/us-qsbs-section-1202) may exclude gain on stock entirely. See [C corporation taxes](/blogs/us-c-corporation-taxes).",
          "S corporations and partnerships: gain generally passes through once to owners, with character determined by the underlying assets. An S corporation that converted from a C corporation within the last five years may owe built-in gains tax.",
          "Sole proprietors: each asset is treated as sold separately.",
        ],
      },
      {
        heading: "How and when you're paid",
        body: [
          "Installment sales: if part of the price is paid in later years (a seller note), gain is generally taxed as payments are received, spreading income over several years and possibly lower brackets. Recapture income is taxed in the year of sale regardless, and interest applies on large deferred amounts.",
          "Earnouts: contingent payments based on future performance are often reported under installment rules for contingent prices.",
          "Consulting and employment agreements with the buyer are ordinary compensation income, not sale proceeds.",
          "Rates: long-term capital gains are taxed at 0%, 15% or 20%, and active owners selling an active business generally avoid the 3.8% net investment income tax on their share; passive owners don't. See our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026). State taxes apply as well.",
        ],
      },
      {
        heading: "Planning before the sale",
        body: [
          "Start early: clean financial statements and tax returns increase value and reduce buyer discounts. Review entity structure; some changes, such as converting an LLC to a C corporation for QSBS, need years to pay off. If you're winding down instead, see [closing a business](/blogs/us-closing-a-business-taxes).",
          "Consider charitable planning (contributing interests to a donor-advised fund or charitable remainder trust before a sale is binding), gifting interests to family or trusts, and state residency, all of which must happen before a deal is substantially agreed.",
          "Model the after-tax proceeds under each structure and allocation, and have your tax adviser review the letter of intent before signing. Afterwards, report the sale on Form 4797, Form 8949 and Schedule D, Form 6252 for installments, and Form 8594.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the sale of a business taxed as a capital gain?",
        answer: "Partly. Goodwill and stock held long-term are usually capital gain, but inventory, receivables, depreciation recapture on equipment and non-compete payments are taxed as ordinary income.",
      },
      {
        question: "What is the difference between an asset sale and a stock sale?",
        answer: "In an asset sale the buyer purchases the business's assets and gets a stepped-up basis; in a stock sale the buyer purchases the owner's shares and inherits the entity. Sellers usually prefer stock sales for tax reasons.",
      },
      {
        question: "What is Form 8594?",
        answer: "The form buyers and sellers in an asset acquisition file to report how the purchase price is allocated among seven classes of assets.",
      },
      {
        question: "Can I spread the tax on a business sale over several years?",
        answer: "Yes, with an installment sale where part of the price is paid later. Gain is taxed as payments are received, although depreciation recapture is taxed in the year of sale.",
      },
    ],
  },
};
