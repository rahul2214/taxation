import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const yearEndTaxPlanningIndividualsPost: BlogPost = {
  id: "103",
  slug: "us-year-end-tax-planning-individuals",
  title: "Year-End Tax Planning Checklist for Individuals",
  excerpt: "What to review before December 31 to lower your 2026 tax bill: retirement contributions, harvesting losses, charitable timing under the new rules, the SALT cap, Roth conversions, RMDs and QCDs, gifts, and the estimated payment due in January.",
  category: "Retirement & Planning",
  tags: ["Year-End Tax Planning", "Tax Checklist", "Retirement Contributions", "Roth Conversion", "Charitable Giving", "2026 Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-tax-loss-harvesting",
    "us-charitable-deduction-2026",
    "us-itemized-vs-standard-deduction",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Year-End Tax Planning Checklist for Individuals (2026)",
    metaDescription: "A 2026 year-end tax checklist: 401(k) and IRA limits, loss harvesting, charitable timing, the SALT cap, Roth conversions, RMDs, QCDs, gifts and estimates.",
    keywords: [
      "year end tax planning",
      "year end tax checklist 2026",
      "tax moves before december 31",
      "401k limit 2026",
      "roth conversion year end",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Most tax-saving moves must happen by December 31: 401(k) deferrals, loss harvesting, charitable gifts, Roth conversions, RMDs and QCDs.",
    "IRA and HSA contributions for 2026 can still be made until April 15, 2027.",
    "2026 is the first year of the 0.5% charitable floor and the $1,000/$2,000 deduction for non-itemizers, which changes how to time gifts.",
    "Check withholding and make the fourth estimated payment by January 15, 2027 to avoid underpayment penalties.",
  ],
  sources: [
    { label: "IRS: 401(k) limit increases to $24,500 for 2026 (IRA limit $7,500)", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
    { label: "IRS: Tax Withholding Estimator", url: "https://www.irs.gov/individuals/tax-withholding-estimator" },
    { label: "IRS: Required minimum distributions", url: "https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs" },
  ],
  content: {
    introduction: "The last weeks of the year are when tax planning actually happens. Once December 31 passes, most of the levers for 2026 are gone, and the return becomes a record of decisions already made. This checklist covers the moves worth reviewing now, with the 2026 figures. Not every item applies to everyone; the point is to check which ones apply to you while there's still time.",
    sections: [
      {
        heading: "1. Retirement contributions",
        body: [
          "401(k), 403(b) and most 457 plans: the 2026 employee deferral limit is $24,500, plus an $8,000 catch-up at 50 or older, and a higher catch-up of $11,250 for ages 60 to 63. Deferrals must come out of 2026 paychecks, so ask payroll now if you want to increase your last contributions. From 2026, catch-up contributions for people whose prior-year wages exceeded the threshold must go in as Roth.",
          "IRAs: up to $7,500 for 2026, plus $1,100 at 50 or older, with a deadline of April 15, 2027. High earners can consider a [backdoor Roth](/blogs/backdoor-roth-ira-high-earner-guide).",
          "HSA: up to $4,400 self-only or $8,750 family coverage for 2026 ($1,000 more at 55 or older), also through April 15, 2027. See our [HSA guide](/blogs/us-hsa-tax-rules).",
        ],
      },
      {
        heading: "2. Investments",
        body: [
          "Harvest losses to offset gains realized this year, and up to $3,000 of other income, while avoiding the wash sale rule; see [tax-loss harvesting](/blogs/us-tax-loss-harvesting).",
          "If your taxable income is low this year, you may be in the 0% long-term capital gains bracket (up to $49,450 single or $98,900 joint for 2026) and can realize gains tax-free. Our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026) has the brackets.",
          "Check mutual fund year-end distributions before buying new fund shares in a taxable account, to avoid buying a taxable distribution.",
        ],
      },
      {
        heading: "3. Deductions and charitable giving",
        body: [
          "Decide whether you'll itemize. With the SALT cap at $40,400 for 2026 (phasing down above $505,000 of MAGI), more homeowners may itemize; see [itemize or standard deduction](/blogs/us-itemized-vs-standard-deduction).",
          "Charitable timing: from 2026, itemizers deduct only gifts above 0.5% of AGI, and non-itemizers can deduct up to $1,000 ($2,000 joint) of cash gifts. If you itemize, consider bunching several years of giving into one year with a donor-advised fund; if you don't, make sure cash gifts go directly to charities. Our [charitable guide](/blogs/us-charitable-deduction-2026) explains the rules.",
          "Give appreciated stock instead of cash to avoid capital gains tax, and if you're 70½ or older, use a qualified charitable distribution from your IRA (up to $111,000 for 2026).",
        ],
        tip: "Medical expenses are deductible only above 7.5% of AGI. If you're close and planning procedures or dental work, scheduling them in the same year can push you over.",
      },
      {
        heading: "4. Retirement income and conversions",
        body: [
          "Required minimum distributions: if you're 73 or older, or have an inherited IRA subject to annual RMDs, take this year's RMD by December 31 to avoid a 25% excise tax (10% if corrected promptly).",
          "Roth conversions: converting traditional IRA money to a Roth is taxed this year but grows tax-free afterward. A lower-income year, such as early retirement before Social Security, is often a good time. Conversions must be completed by December 31. See our [Roth conversion guide](/blogs/us-roth-conversion).",
          "Watch the effect of extra income on Medicare premiums, [Social Security taxation](/blogs/us-social-security-taxable) and the senior deduction phase-out above $75,000 ($150,000 joint).",
        ],
      },
      {
        heading: "5. Family and gifts",
        body: [
          "Annual gifts of up to $19,000 per recipient ($38,000 for a married couple) don't need a gift tax return. Gifts to a [529 plan](/blogs/us-529-plan-tax-benefits) can front-load five years.",
          "Use flexible spending account balances before they're forfeited, and check dependent care FSA elections for next year: the limit rises to $7,500 from 2026.",
        ],
      },
      {
        heading: "6. Payments and paperwork",
        body: [
          "Run the IRS Tax Withholding Estimator. If you're short, increasing withholding in December counts as if paid evenly through the year, which can avoid an underpayment penalty more easily than a late estimated payment.",
          "The fourth [quarterly estimated payment](/blogs/us-quarterly-estimated-taxes) for 2026 is due January 15, 2027.",
          "Gather records for the new deductions: tips and overtime need to be shown on W-2s or other statements, and car loan interest requires the loan details; see our guide to the [tips, overtime and senior deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
          "Business owners have their own list; see [year-end planning for small business owners](/blogs/us-year-end-tax-planning-business).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the 401(k) contribution limit for 2026?",
        answer: "$24,500 in employee deferrals, plus an $8,000 catch-up at age 50 or older, or $11,250 for ages 60 to 63.",
      },
      {
        question: "Can I still make 2026 IRA contributions after December 31?",
        answer: "Yes. IRA and HSA contributions for 2026 can be made until April 15, 2027.",
      },
      {
        question: "Do Roth conversions have to be done by year-end?",
        answer: "Yes. A conversion counts for the year in which it's completed, so it must be done by December 31 to count for 2026.",
      },
      {
        question: "When is the last estimated tax payment for 2026?",
        answer: "January 15, 2027.",
      },
    ],
  },
};
