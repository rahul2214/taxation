import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const texasFranchiseFloridaCorporateTaxPost: BlogPost = {
  id: "122",
  slug: "us-texas-franchise-florida-corporate-tax",
  title: "Texas Franchise Tax and Florida Corporate Income Tax for Small Businesses",
  excerpt: "Texas and Florida have no personal income tax, but businesses there still face state taxes. How the Texas franchise (margin) tax works, the $2.65 million no-tax-due threshold for 2026 and 2027 reports, Florida's 5.5% corporate income tax, who pays each, and the deadlines.",
  category: "State Taxes",
  tags: ["Texas Franchise Tax", "Florida Corporate Income Tax", "State Taxes", "Margin Tax", "LLC", "C Corporation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-states-with-no-income-tax",
    "us-llc-annual-fees-by-state",
    "us-c-corporation-taxes",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Texas Franchise Tax and Florida Corporate Tax (2026)",
    metaDescription: "Texas franchise tax and Florida corporate tax: the $2.65M no-tax-due threshold, margin rates, information reports, and Florida's 5.5% rate.",
    keywords: [
      "texas franchise tax",
      "texas franchise tax no tax due threshold",
      "florida corporate income tax",
      "texas margin tax",
      "florida f-1120",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "The Texas franchise tax applies to most LLCs, corporations and partnerships, but entities with annualized total revenue at or below $2.65 million (2026 and 2027 reports) owe no tax.",
    "Below the threshold, Texas entities don't file a franchise tax report but must still file a Public Information Report or Ownership Information Report by May 15.",
    "Above it, the tax is generally 0.75% of taxable margin (0.375% for retailers and wholesalers), or 0.331% of revenue under the EZ computation for revenue up to $20 million.",
    "Florida's 5.5% corporate income tax applies to C corporations and LLCs taxed as corporations, after a $50,000 exemption; S corporations and pass-through LLCs generally don't pay it.",
  ],
  sources: [
    { label: "Texas Comptroller: Franchise tax", url: "https://comptroller.texas.gov/taxes/franchise/" },
    { label: "Texas Comptroller: 2026 franchise tax report forms", url: "https://comptroller.texas.gov/taxes/franchise/forms/2026-franchise.php" },
    { label: "Florida Department of Revenue: Corporate income tax", url: "https://floridarevenue.com/taxes/taxesfees/Pages/corporate.aspx" },
  ],
  content: {
    introduction: "Texas and Florida attract businesses and residents partly because neither has a personal income tax. That doesn't mean businesses pay no state tax. Texas taxes most business entities through its franchise tax, though small businesses below the revenue threshold owe nothing. Florida taxes corporations, but not most pass-through businesses. Here's how each works for a small business.",
    sections: [
      {
        heading: "Texas franchise tax: who it applies to",
        body: [
          "The franchise tax applies to taxable entities formed in Texas or doing business there: corporations, LLCs (including single-member LLCs), limited partnerships, limited liability partnerships, professional associations and business trusts.",
          "Not subject: sole proprietors (individuals operating without an entity), general partnerships owned entirely by individuals, and certain passive entities and nonprofits.",
        ],
      },
      {
        heading: "The no-tax-due threshold",
        body: [
          "Entities whose annualized total revenue is at or below the threshold owe no franchise tax. It was raised to $2.47 million from 2024, and for 2026 and 2027 reports it's $2.65 million.",
          "Below the threshold, you don't file a franchise tax report, but you must still file a Public Information Report (corporations and LLCs) or Ownership Information Report (partnerships and others) each year. Missing it can lead to forfeiture of the entity's right to do business in Texas.",
        ],
      },
      {
        heading: "How the tax is calculated above the threshold",
        body: [
          "The tax is based on taxable margin, which is total revenue minus the largest of: cost of goods sold, compensation (subject to a per-person cap), 30% of revenue, or $1 million. The result is apportioned to Texas by receipts.",
          "Rates: 0.75% for most entities, and 0.375% for qualifying retailers and wholesalers.",
          "EZ computation: entities with total revenue of $20 million or less can instead pay 0.331% of apportioned revenue, with no deductions. It's simpler but can cost more for businesses with large costs.",
          "Reports are due May 15 each year, based on the prior year's accounting period. Extensions are available, with payment requirements.",
        ],
        tip: "If your revenue is near $2.65 million, keep in mind that the threshold uses annualized total revenue. A short first year is annualized, so a new business with $1.5 million in six months could be over the line.",
      },
      {
        heading: "Florida corporate income tax",
        body: [
          "Florida imposes a corporate income/franchise tax of 5.5% on C corporations and LLCs taxed as corporations that do business, earn income or exist in Florida. The first $50,000 of Florida net income is exempt (shared among members of a controlled group).",
          "The calculation starts with federal taxable income, applies Florida adjustments, and apportions income to Florida for multistate businesses.",
          "S corporations generally aren't subject to Florida income tax, except on certain built-in gains or passive income. LLCs taxed as partnerships or disregarded entities, and sole proprietors, don't pay it either, and their owners pay no Florida personal income tax.",
          "Returns are filed on Form F-1120, generally due the first day of the fifth month after the tax year ends (May 1 for calendar-year corporations). Corporations expecting more than $2,500 of tax must make estimated payments.",
        ],
      },
      {
        heading: "Other state obligations",
        body: [
          "Both states have sales tax (Texas 6.25% state rate plus local, Florida 6% plus local surtaxes) and state unemployment tax for employers. Florida LLCs and corporations file an annual report with the Division of Corporations, due by May 1; see our [LLC annual fees guide](/blogs/us-llc-annual-fees-by-state).",
          "Federal income tax applies as usual. If you're choosing an entity type, our [C corporation taxes guide](/blogs/us-c-corporation-taxes) and list of [states with no income tax](/blogs/us-states-with-no-income-tax) are useful background.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the Texas franchise tax no-tax-due threshold for 2026?",
        answer: "$2.65 million of annualized total revenue for 2026 and 2027 reports, up from $2.47 million. Entities at or below it owe no franchise tax.",
      },
      {
        question: "Do Texas LLCs have to file anything if they owe no franchise tax?",
        answer: "Yes. They must file a Public Information Report (or Ownership Information Report) by May 15 each year, even though no franchise tax report is required.",
      },
      {
        question: "What is the Florida corporate income tax rate?",
        answer: "5.5% of Florida net income after a $50,000 exemption, for C corporations and LLCs taxed as corporations.",
      },
      {
        question: "Do Florida S corporations pay state income tax?",
        answer: "Generally no. S corporations are typically exempt except for certain built-in gains or passive income, and Florida has no personal income tax on owners.",
      },
    ],
  },
};
