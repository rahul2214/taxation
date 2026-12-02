import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const socialSecurityTaxablePost: BlogPost = {
  id: "31",
  slug: "us-social-security-taxable",
  title: "Is Social Security Taxable? How Much of Your Benefits Gets Taxed",
  excerpt: "Up to 85% of Social Security benefits can be taxable, depending on your other income. How provisional income works, worked examples, the new $6,000 senior deduction, withholding, and the eight states that still tax benefits in 2026.",
  category: "Retirement & Planning",
  tags: ["Social Security", "Retirement Income", "Provisional Income", "Senior Deduction", "Form W-4V", "SSA-1099"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-no-tax-on-tips-overtime-senior-deduction",
    "us-state-income-tax-guide",
    "backdoor-roth-ira-high-earner-guide",
  ],
  serviceSlug: "retirement-estate-tax-planning",
  seo: {
    metaTitle: "Is Social Security Taxable? How Benefits Are Taxed (2026)",
    metaDescription: "How much Social Security is taxable: provisional income thresholds, worked examples, the $6,000 senior deduction and the 8 states that tax benefits.",
    keywords: [
      "is social security taxable",
      "social security tax calculation",
      "provisional income",
      "senior deduction",
      "states that tax social security",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "None, half or up to 85% of your benefits can be taxable, depending on your provisional income: other income plus half your benefits.",
    "The thresholds are $25,000 and $34,000 for single filers and $32,000 and $44,000 for joint filers, and they aren't adjusted for inflation.",
    "People 65 or older can claim the new $6,000 senior deduction for 2025 to 2028, which reduces taxable income, not the taxable share of benefits.",
    "Eight states still tax Social Security in 2026 after West Virginia ended its tax: Colorado, Connecticut, Minnesota, Montana, New Mexico, Rhode Island, Utah and Vermont.",
  ],
  sources: [
    { label: "IRS Publication 915: Social Security and Equivalent Railroad Retirement Benefits", url: "https://www.irs.gov/publications/p915" },
    { label: "SSA: 2.8% cost-of-living increase for 2026", url: "https://www.ssa.gov/news/en/press/releases/2025-10-24.html" },
    { label: "IRS: OBBBA deductions for working Americans and seniors", url: "https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors" },
    { label: "IRS: About Form W-4V, Voluntary Withholding Request", url: "https://www.irs.gov/forms-pubs/about-form-w-4-v" },
  ],
  content: {
    introduction: "Social Security benefits rose 2.8% for 2026, and for many retirees a share of those benefits is taxable. Whether yours are depends on your other income. Low-income retirees usually pay no federal tax on their benefits; once other income from pensions, IRA withdrawals, work or investments passes certain thresholds, up to 85% becomes taxable. Here is how the calculation works and how to plan around it.",
    sections: [
      {
        heading: "The provisional income test",
        body: [
          "The IRS uses provisional income (sometimes called combined income): your adjusted gross income not counting Social Security, plus tax-exempt interest (such as municipal bond interest), plus half of your Social Security benefits.",
          "Single, head of household or qualifying surviving spouse: if provisional income is $25,000 or less, none of your benefits are taxable. Between $25,000 and $34,000, up to 50% can be. Above $34,000, up to 85% can be.",
          "Married filing jointly: the thresholds are $32,000 and $44,000. Married filing separately and living with your spouse at any time during the year: up to 85% can be taxable from the first dollar.",
          "These thresholds were set in law decades ago and are not adjusted for inflation, so each year more retirees cross them.",
        ],
      },
      {
        heading: "Worked examples",
        body: [
          "Single retiree with $30,000 of benefits and $10,000 of IRA withdrawals: provisional income is $10,000 + $15,000 = $25,000. None of the benefits are taxable.",
          "Same retiree with $20,000 of IRA withdrawals: provisional income is $35,000, just over the upper threshold. About $5,350 of the $30,000 in benefits is taxable. The extra $10,000 of withdrawals made $5,350 more of the benefits taxable as well.",
          "Married couple with $40,000 of benefits and $60,000 of pension and investment income: provisional income is $80,000, well above $44,000, so the maximum 85%, or $34,000, of their benefits is taxable.",
        ],
        tip: "That second example is the tax torpedo: in the range where benefits are becoming taxable, each extra dollar of income can make up to 85 cents of benefits taxable too, pushing the effective rate on that dollar well above your bracket.",
      },
      {
        heading: "The new senior deduction",
        body: [
          "For 2025 through 2028, people aged 65 or older can claim an extra $6,000 deduction each ($12,000 for a married couple who both qualify). It phases out above $75,000 of modified adjusted gross income, or $150,000 for joint filers, and married couples must file jointly to claim it.",
          "The deduction reduces your taxable income; it doesn't change how much of your Social Security is taxable. For many retirees, though, it is large enough that little or no federal tax is left. See [who qualifies for the senior deduction](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
        ],
      },
      {
        heading: "Paying the tax: withholding or estimates",
        body: [
          "You'll receive Form SSA-1099 each January showing the benefits paid. Nothing is withheld for federal tax unless you ask. You can file Form W-4V with the Social Security Administration to have 7%, 10%, 12% or 22% of each payment withheld.",
          "Alternatively, make quarterly estimated payments, or increase withholding from a pension or IRA distribution to cover the tax on your benefits. Retirees often find withholding simpler than remembering four estimated payment dates.",
        ],
      },
      {
        heading: "Ways to reduce the tax",
        body: [
          "Manage the timing of IRA withdrawals and Roth conversions so provisional income stays below a threshold in some years. Withdrawals from a Roth IRA don't count toward provisional income, which makes Roth savings valuable in retirement.",
          "After age 70½, qualified charitable distributions from an IRA go directly to charity, count toward required minimum distributions and are excluded from income, so they don't raise provisional income.",
        ],
      },
      {
        heading: "State taxes on Social Security",
        body: [
          "Most states don't tax Social Security. West Virginia completed its phase-out on January 1, 2026, leaving eight states that tax benefits to some degree in 2026: Colorado, Connecticut, Minnesota, Montana, New Mexico, Rhode Island, Utah and Vermont. Most of them exempt retirees below certain income levels or above a certain age.",
          "Moving in retirement? Our [state income tax guide](/blogs/us-state-income-tax-guide) explains how residency and state taxes work.",
        ],
      },
    ],
    faq: [
      {
        question: "At what age is Social Security no longer taxable?",
        answer: "Age doesn't matter for federal tax. Whether benefits are taxable depends on your provisional income. Some states that tax benefits exempt retirees above a certain age.",
      },
      {
        question: "What percentage of Social Security is taxable?",
        answer: "0%, up to 50% or up to 85%, depending on provisional income. For single filers the thresholds are $25,000 and $34,000; for joint filers $32,000 and $44,000.",
      },
      {
        question: "Does the new senior deduction make Social Security tax-free?",
        answer: "Not directly. The $6,000 deduction for people 65 and older reduces taxable income but doesn't change the taxable share of benefits. It does mean many retirees owe less or no federal tax.",
      },
      {
        question: "Which states tax Social Security in 2026?",
        answer: "Colorado, Connecticut, Minnesota, Montana, New Mexico, Rhode Island, Utah and Vermont, often with income- or age-based exemptions. West Virginia stopped taxing benefits from January 1, 2026.",
      },
    ],
  },
};
