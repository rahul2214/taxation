import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const cCorporationTaxesPost: BlogPost = {
  id: "66",
  slug: "us-c-corporation-taxes",
  title: "C Corporation Taxes: the 21% Rate, Form 1120 and Double Taxation",
  excerpt: "A C corporation pays a flat 21% federal tax on its profits, and shareholders pay again on dividends. How C corp taxes work, Form 1120 deadlines, estimated payments, and when the structure makes sense for a small business.",
  category: "Small Business",
  tags: ["C Corporation", "Form 1120", "Corporate Tax Rate", "Double Taxation", "Dividends", "Business Structure"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-convert-llc-to-c-corp",
    "us-qsbs-section-1202",
    "llc-vs-scorp-tax-savings-guide",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "C Corp Taxes: 21% Rate, Form 1120 and Double Taxation",
    metaDescription: "How C corporations are taxed: the flat 21% rate, double taxation of dividends, Form 1120 due dates, estimated taxes, and when a C corp makes sense.",
    keywords: [
      "c corp tax rate",
      "c corporation taxes",
      "form 1120",
      "double taxation c corp",
      "c corp vs s corp",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "C corporations pay a flat 21% federal income tax on taxable income, plus state corporate taxes in most states.",
    "Dividends paid from after-tax profit are taxed again to shareholders, generally at 0%, 15% or 20%, plus 3.8% net investment income tax for higher earners.",
    "Form 1120 is due April 15 for calendar-year corporations, extendable to October 15, and corporations make quarterly estimated payments.",
    "C corps suit businesses that reinvest profits, raise venture capital or want QSBS treatment; owner-operated businesses that distribute profit usually pay less as pass-throughs.",
  ],
  sources: [
    { label: "IRS: About Form 1120", url: "https://www.irs.gov/forms-pubs/about-form-1120" },
    { label: "IRS: Instructions for Form 1120", url: "https://www.irs.gov/instructions/i1120" },
    { label: "IRS: Forming a corporation", url: "https://www.irs.gov/businesses/small-businesses-self-employed/forming-a-corporation" },
  ],
  content: {
    introduction: "Most small businesses are pass-throughs: sole proprietorships, partnerships, LLCs and S corporations whose profits are taxed once, on the owners' returns. A C corporation is different. It's a separate taxpayer that pays its own income tax, and its shareholders pay tax again when profits are distributed. That sounds strictly worse, but the flat 21% rate, retained earnings and investor expectations make it the right choice for some businesses. Here's how it works.",
    sections: [
      {
        heading: "The 21% corporate rate",
        body: [
          "Since 2018, C corporations have paid a flat 21% federal tax on taxable income, with no graduated brackets. A corporation with $200,000 of taxable income owes $42,000 in federal tax.",
          "Most states add their own corporate income or franchise tax, from zero in a handful of states to rates above 9% in others. Some states use gross receipts taxes instead.",
          "Taxable income is broadly revenue less deductible expenses, including owners' salaries, which C corporations deduct like any other wages. Corporations don't get the qualified business income deduction that pass-through owners can claim.",
        ],
      },
      {
        heading: "Double taxation",
        body: [
          "When the corporation pays dividends out of after-tax profit, shareholders pay tax on them. Qualified dividends are taxed at 0%, 15% or 20% depending on income, and higher earners also pay the 3.8% net investment income tax.",
          "Example: $100,000 of profit. The corporation pays $21,000, leaving $79,000. Paid out as a qualified dividend to a shareholder in the 15% bracket, it costs another $11,850, a combined rate of about 33%. At the 20% rate plus 3.8%, the combined rate is close to 40%.",
          "Owner-employees can reduce double taxation by taking reasonable salaries (deductible to the corporation, taxed once to the owner), but excessive pay can be challenged, and salaries carry payroll taxes.",
        ],
      },
      {
        heading: "When the C corp structure makes sense",
        body: [
          "Reinvesting profits: if profit stays in the business to fund growth, it's taxed only at 21% until distributed, which can be lower than the owners' personal rates.",
          "Outside investors: venture capital funds generally invest in C corporations, often Delaware C corporations, because of preferred stock, option plans and investor tax considerations. S corporations can't have more than one class of stock or entity shareholders.",
          "Qualified small business stock: shareholders of certain C corporations can exclude gain on sale under Section 1202. See our [QSBS guide](/blogs/us-qsbs-section-1202).",
          "Owners who want to take most profit out each year usually pay less as an S corporation or partnership; see our [LLC vs S corp guide](/blogs/llc-vs-scorp-tax-savings-guide). Founders moving from an LLC can read about [converting an LLC to a C corp](/blogs/us-convert-llc-to-c-corp).",
        ],
      },
      {
        heading: "Form 1120 and deadlines",
        body: [
          "A calendar-year C corporation files Form 1120 by April 15 (April 15, 2027 for 2026). Fiscal-year corporations generally file by the 15th day of the fourth month after year-end. [Form 7004](/blogs/us-form-7004-business-extension) gives a six-month extension to file, not to pay.",
          "Corporations expecting to owe $500 or more must make quarterly estimated tax payments, due on the 15th day of the 4th, 6th, 9th and 12th months of the tax year (April 15, June 15, September 15 and December 15 for calendar-year corporations). Underpayment triggers a penalty calculated on Form 2220.",
          "Corporations file every year they exist, even with no income.",
        ],
        tip: "A C corporation's losses stay in the corporation. They carry forward to offset future corporate profit but can't be deducted by shareholders, unlike losses in a pass-through.",
      },
      {
        heading: "Other C corp rules to know",
        body: [
          "Accumulated earnings tax: a 20% penalty tax can apply if a corporation keeps profits beyond its reasonable business needs to avoid shareholder dividend tax. Most companies have a large allowance before this matters.",
          "Personal holding companies: corporations whose income is mostly passive and closely held can face an additional tax on undistributed income.",
          "Selling the business: buyers often prefer to buy assets, while a C corporation selling assets pays corporate tax and then shareholders pay tax on the liquidation proceeds. Exit plans should be considered when choosing the structure.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the C corporation tax rate?",
        answer: "A flat 21% federal rate on taxable income, plus state corporate income or franchise tax in most states.",
      },
      {
        question: "What is double taxation?",
        answer: "Corporate profit is taxed once at the corporate level, then again to shareholders when it's paid out as dividends.",
      },
      {
        question: "When is Form 1120 due?",
        answer: "April 15 for calendar-year corporations, extendable to October 15 with Form 7004. Tax is still due by the original date.",
      },
      {
        question: "Is a C corp better than an S corp for a small business?",
        answer: "Usually not for owners who take most profits out each year. C corps tend to suit businesses that reinvest profits, raise venture capital or want QSBS benefits.",
      },
    ],
  },
};
