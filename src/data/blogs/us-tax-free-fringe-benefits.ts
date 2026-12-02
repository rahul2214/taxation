import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const taxFreeFringeBenefitsPost: BlogPost = {
  id: "82",
  slug: "us-tax-free-fringe-benefits",
  title: "Tax-Free Fringe Benefits: What Employers Can Offer and Report",
  excerpt: "Some benefits cost the employer a deductible dollar and reach the employee tax-free. The main tax-free fringe benefits for 2026, their limits, what changed under the 2025 tax law, the special rules for S corp owners, and what must go on the W-2.",
  category: "Small Business",
  tags: ["Fringe Benefits", "Employee Benefits", "Dependent Care", "Commuter Benefits", "Educational Assistance", "Payroll"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-accountable-plan",
    "us-payroll-taxes-explained",
    "us-hsa-tax-rules",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Tax-Free Fringe Benefits for 2026: Limits and Rules",
    metaDescription: "Tax-free fringe benefits for 2026: health coverage, $340 commuter limit, $7,500 dependent care, $5,250 education, de minimis perks and W-2 reporting.",
    keywords: [
      "tax free fringe benefits",
      "fringe benefits 2026",
      "dependent care assistance 7500",
      "commuter benefits 2026 limit",
      "educational assistance 5250",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A fringe benefit is taxable wages unless a specific rule excludes it. Tax-free benefits are deductible to the employer and free of income and payroll tax to the employee.",
    "2026 limits: $340 a month each for transit and parking, $7,500 for dependent care assistance (up from $5,000), $5,250 for educational assistance, and $3,400 for health FSA contributions.",
    "The 2025 tax law made student loan repayment through educational assistance permanent and permanently ended the exclusions for bicycle commuting and most moving expenses.",
    "More-than-2% S corporation shareholders are treated like partners for many fringe benefits, so some benefits become taxable wages for them.",
  ],
  sources: [
    { label: "IRS: Publication 15-B, Employer's Tax Guide to Fringe Benefits", url: "https://www.irs.gov/publications/p15b" },
    { label: "IRS: Revenue Procedure 2025-32 (2026 inflation adjustments)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "EY Tax News: 2026 inflation adjustments for fringe benefits", url: "https://taxnews.ey.com/news/2025-2076-2026-inflation-adjustments-for-fringe-benefits-and-other-payroll-related-provisions-updated-by-irs-guidance-and-obbba" },
  ],
  content: {
    introduction: "When a small business wants to reward or retain employees, a dollar of tax-free benefit can be worth more to the employee than a dollar of salary, and it costs the business no payroll tax. The tax code lists which benefits qualify and sets limits on many of them. Anything outside those rules is taxable wages and must go through payroll. Here's the 2026 picture.",
    sections: [
      {
        heading: "The starting point: benefits are taxable unless excluded",
        body: [
          "Any benefit an employer provides (cash, property or services) is taxable compensation unless the law specifically excludes it. Taxable benefits are added to wages, subject to income tax withholding and Social Security and Medicare, and reported on the W-2. Gift cards and cash are always taxable, however small.",
          "Tax-free benefits, by contrast, are deductible by the business and excluded from the employee's income and payroll taxes. Many must be offered under a written plan and without favoring highly compensated employees.",
        ],
      },
      {
        heading: "Health and welfare benefits",
        body: [
          "Health insurance: employer-paid premiums for an accident or health plan are tax-free, as are employee premiums paid pre-tax through a cafeteria plan.",
          "Health FSA: employees can contribute up to $3,400 for 2026 plan years, with up to $680 carried over if the plan allows. HSA contributions through payroll are also tax-free within the annual limits; see our [HSA guide](/blogs/us-hsa-tax-rules).",
          "Small employers without a group plan can use a QSEHRA to reimburse individual premiums and medical costs tax-free, up to $6,450 for self-only and $13,100 for family coverage in 2026.",
          "Group-term life insurance: coverage up to $50,000 is tax-free; the cost of coverage above that is taxable wages.",
        ],
      },
      {
        heading: "Family and education benefits",
        body: [
          "Dependent care assistance: up to $7,500 a year ($3,750 if married filing separately) starting in 2026, raised from $5,000 by the One Big Beautiful Bill Act and not indexed for inflation.",
          "Educational assistance: up to $5,250 a year for tuition, fees and books, under a written plan. Paying principal and interest on an employee's qualified student loans counts toward the same limit, and the 2025 law made that permanent. The $5,250 will be indexed for inflation for years after 2026.",
          "Adoption assistance: up to $17,670 for 2026 is excluded from income tax (but not from Social Security and Medicare).",
        ],
      },
      {
        heading: "Commuting and workplace benefits",
        body: [
          "Transit passes and vanpools: up to $340 a month in 2026. Qualified parking: a separate $340 a month. The employer can't deduct the cost of these transportation benefits, but they remain tax-free to employees.",
          "Bicycle commuting reimbursements and most moving expense reimbursements are taxable; the 2025 law made those suspensions permanent (moving benefits remain excludable for certain active-duty military members).",
          "Working condition fringes: items an employee could deduct as business expenses if they paid them, such as a work laptop, professional subscriptions or business use of a company car. Employer-provided cell phones given primarily for business reasons are tax-free.",
          "De minimis fringes: small, occasional items where tracking is impractical, such as occasional snacks, holiday gifts of modest value (not cash or gift cards), or occasional event tickets.",
          "Employee discounts and no-additional-cost services, achievement awards of tangible property within set limits, and on-site gyms can also be tax-free.",
        ],
        tip: "Gift cards are the most common fringe benefit mistake. A $50 gift card is taxable wages and must go through payroll; a $50 fruit basket at the holidays generally isn't.",
      },
      {
        heading: "S corporation owners",
        body: [
          "Shareholders who own more than 2% of an S corporation are treated like partners for many fringe benefits. Health insurance the company pays for them is included in their W-2 wages (though not in Social Security and Medicare wages), and benefits such as group-term life, dependent care through a cafeteria plan and parking are generally taxable to them. Working condition and de minimis fringes still apply.",
          "Owners who pay business costs personally can be reimbursed tax-free through an [accountable plan](/blogs/us-accountable-plan) instead.",
        ],
      },
      {
        heading: "Reporting",
        body: [
          "Taxable benefits go into W-2 wages through payroll, with withholding. Some tax-free benefits are still reported on the W-2 for information, for example dependent care in box 10, employer health coverage in box 12 (code DD) for larger employers, and HSA contributions (code W). IRS Publication 15-B lists the treatment of each benefit. See our [payroll taxes guide](/blogs/us-payroll-taxes-explained) for the withholding side.",
        ],
      },
    ],
    faq: [
      {
        question: "What fringe benefits are tax-free in 2026?",
        answer: "Common ones include employer health coverage, transit and parking up to $340 a month each, dependent care up to $7,500, educational assistance up to $5,250, group-term life up to $50,000 of coverage, and working condition and de minimis fringes.",
      },
      {
        question: "Are gift cards a tax-free benefit?",
        answer: "No. Cash and gift cards are always taxable wages, regardless of amount, and must go through payroll.",
      },
      {
        question: "What is the 2026 dependent care assistance limit?",
        answer: "$7,500 per year ($3,750 for married filing separately), raised from $5,000 by the 2025 tax law.",
      },
      {
        question: "Can S corp owners get tax-free fringe benefits?",
        answer: "Partly. More-than-2% shareholders are treated like partners, so benefits such as health insurance and group-term life are taxable to them, but working condition and de minimis fringes still apply.",
      },
    ],
  },
};
