import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const smallBusinessTaxCreditsPost: BlogPost = {
  id: "109",
  slug: "us-small-business-tax-credits",
  title: "Small Business Tax Credits Owners Often Miss",
  excerpt: "A tax credit cuts your tax bill dollar for dollar, yet many small businesses never claim the ones they qualify for. The retirement plan startup credits, health insurance credit, research credit, childcare and paid leave credits, accessibility credit, and the status of the WOTC.",
  category: "Small Business",
  tags: ["Tax Credits", "Small Business", "Retirement Plan Credit", "Health Insurance Credit", "R&D Credit", "WOTC"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-rd-tax-credit-startups",
    "us-first-employee-payroll-checklist",
    "us-tax-free-fringe-benefits",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Small Business Tax Credits Owners Often Miss (2026)",
    metaDescription: "Small business tax credits for 2026: retirement plan startup credits, the health insurance credit, R&D, childcare and paid leave credits, and WOTC.",
    keywords: [
      "small business tax credits",
      "retirement plan startup credit",
      "small business health care tax credit",
      "employer childcare credit 2026",
      "work opportunity tax credit 2026",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Small employers starting a retirement plan can get up to $5,000 a year for three years toward startup costs, plus credits for employer contributions and automatic enrollment.",
    "Employers with fewer than 25 full-time-equivalent employees and modest average wages may get a credit of up to 50% of health premiums paid through the SHOP marketplace.",
    "From 2026, the employer childcare credit is larger, and the paid family and medical leave credit is permanent.",
    "The Work Opportunity Tax Credit lapsed for employees starting after December 31, 2025; it applies only if Congress renews it.",
  ],
  sources: [
    { label: "IRS: Retirement plans startup costs tax credit", url: "https://www.irs.gov/retirement-plans/retirement-plans-startup-costs-tax-credit" },
    { label: "IRS: Small business health care tax credit", url: "https://www.irs.gov/affordable-care-act/employers/small-business-health-care-tax-credit-and-the-shop-marketplace" },
    { label: "IRS: Employer-provided child care credit, tax year 2026 and later", url: "https://www.irs.gov/businesses/small-businesses-self-employed/employer-provided-child-care-credit-tax-year-2026-and-later" },
    { label: "Congressional Research Service: The Work Opportunity Tax Credit (R43729)", url: "https://www.everycrsreport.com/files/2026-05-13_R43729_ab1bd03cea785873d6fc358b07e7fde0d2d5254c.html" },
  ],
  content: {
    introduction: "Deductions reduce taxable income; credits reduce the tax itself. A $5,000 credit is worth $5,000, whatever your bracket. Several federal credits are aimed specifically at small businesses, but they go unclaimed because owners don't know about them or assume they're too complicated. Here are the ones worth checking each year.",
    sections: [
      {
        heading: "Retirement plan credits",
        body: [
          "Startup cost credit: employers with 100 or fewer employees earning at least $5,000 that start a new 401(k), SEP or SIMPLE plan can claim a credit for plan setup and administration costs for the first three years. For employers with up to 50 employees, it covers 100% of eligible costs, up to the greater of $500 or $250 per eligible non-highly-compensated employee, capped at $5,000 a year.",
          "Employer contribution credit: employers with up to 50 employees can claim a credit of up to $1,000 per employee for employer contributions to a new defined contribution plan (for employees earning up to an inflation-adjusted wage level), phasing down after the first two years. It's partially available to employers with 51 to 100 employees.",
          "Automatic enrollment credit: $500 a year for three years for adding automatic enrollment to a new or existing plan.",
          "Claimed on Form 8881. Plans covering only the owner and spouse generally don't qualify.",
        ],
      },
      {
        heading: "Health insurance credit",
        body: [
          "Employers with fewer than 25 full-time-equivalent employees, average annual wages below an inflation-adjusted limit, that pay at least 50% of employee-only premiums for coverage bought through the SHOP marketplace may claim a credit of up to 50% of premiums paid (35% for tax-exempt employers). It's available for two consecutive years and shrinks as employee count and wages rise. Owners and their family members don't count as employees for this credit. Claimed on Form 8941.",
        ],
      },
      {
        heading: "Research credit",
        body: [
          "Businesses that develop new or improved products, processes or software can often claim the research credit, and qualified startups can apply up to $500,000 a year against payroll taxes. See our [R&D credit guide](/blogs/us-rd-tax-credit-startups).",
        ],
      },
      {
        heading: "Employee benefit credits improved for 2026",
        body: [
          "Employer-provided childcare credit (Form 8882): the 2025 tax law increased it from 2026. Businesses can claim 40% of qualified childcare expenditures (50% for eligible small businesses) plus 10% of childcare resource and referral costs, up to $500,000 a year ($600,000 for eligible small businesses). Small businesses can now pool resources, and employers can use third-party intermediaries.",
          "Paid family and medical leave credit (Form 8994): employers with a written policy providing at least two weeks of paid family and medical leave at 50% or more of normal wages can claim 12.5% to 25% of wages paid during leave. The 2025 law made it permanent and allows a credit based on insurance premiums for leave coverage.",
        ],
        tip: "If you're setting up benefits for your first employees, plan the retirement plan, health coverage and leave policy with the credits in mind. Many small employers set up a plan and never claim the startup credit that would have paid for it.",
      },
      {
        heading: "Accessibility credit",
        body: [
          "Disabled access credit (Form 8826): businesses with $1 million or less of gross receipts or 30 or fewer full-time employees can claim 50% of eligible expenditures between $250 and $10,250 to make their business accessible to people with disabilities, a maximum credit of $5,000 a year. Examples include ramps, accessible websites and sign-language interpreters.",
        ],
      },
      {
        heading: "The Work Opportunity Tax Credit lapse",
        body: [
          "The WOTC gave employers up to $9,600 per hire from targeted groups such as veterans, long-term unemployed workers and SNAP recipients. Its authorization covered employees who began work by December 31, 2025, and Congress hadn't renewed it as of late 2026. Many state workforce agencies are still accepting Form 8850 certifications for 2026 hires in case of retroactive renewal, so screening new hires within 28 days of their start date keeps that option open.",
        ],
      },
      {
        heading: "How credits are used",
        body: [
          "Most of these are general business credits: they reduce income tax, and unused amounts carry back one year and forward twenty. For pass-through businesses, credits flow to the owners' returns. If you're building a team, see [hiring your first employee](/blogs/us-first-employee-payroll-checklist) and [tax-free fringe benefits](/blogs/us-tax-free-fringe-benefits).",
        ],
      },
    ],
    faq: [
      {
        question: "What tax credits are available for small businesses?",
        answer: "Common ones include the retirement plan startup, contribution and auto-enrollment credits, the small business health care credit, the research credit, the employer childcare credit, the paid family leave credit and the disabled access credit.",
      },
      {
        question: "How much is the retirement plan startup credit?",
        answer: "For employers with up to 50 employees, 100% of eligible startup costs up to the greater of $500 or $250 per eligible employee, capped at $5,000 a year, for three years.",
      },
      {
        question: "Is the Work Opportunity Tax Credit available in 2026?",
        answer: "Not unless Congress renews it. Its authorization lapsed for employees who began work after December 31, 2025.",
      },
      {
        question: "What changed for the employer childcare credit in 2026?",
        answer: "It rose to 40% of qualified expenses up to $500,000 a year, or 50% up to $600,000 for eligible small businesses.",
      },
    ],
  },
};
