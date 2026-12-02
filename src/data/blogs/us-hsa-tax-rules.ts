import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const hsaTaxRulesPost: BlogPost = {
  id: "41",
  slug: "us-hsa-tax-rules",
  title: "HSA Tax Rules: 2026 Contribution Limits and Tax-Free Withdrawals",
  excerpt: "A health savings account is the only account that's tax-free going in, while invested and coming out for medical costs. The 2026 limits, who's newly eligible after the 2025 law, the deadline, Form 8889 and the rules on withdrawals.",
  category: "Retirement & Planning",
  tags: ["HSA", "Health Savings Account", "HSA Contribution Limits", "HDHP", "Form 8889", "Bronze Plans"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "backdoor-roth-ira-high-earner-guide",
    "us-california-income-tax",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "HSA Contribution Limits 2026 and HSA Tax Rules",
    metaDescription: "2026 HSA limits: $4,400 self-only and $8,750 family, plus $1,000 at 55. Who's newly eligible, the deadline, Form 8889 and withdrawal rules.",
    keywords: [
      "hsa contribution limits",
      "hsa contribution limits 2026",
      "hsa tax benefits",
      "form 8889",
      "hsa deadline",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "2026 HSA limits: $4,400 with self-only coverage and $8,750 with family coverage, plus a $1,000 catch-up from age 55.",
    "From 2026, bronze and catastrophic marketplace plans count as HSA-compatible, and some direct primary care arrangements no longer block contributions.",
    "You can make 2026 contributions until April 15, 2027, and report them on Form 8889.",
    "Withdrawals for qualified medical costs are tax-free at any age. Other withdrawals before 65 are taxed plus a 20% penalty.",
  ],
  sources: [
    { label: "IRS Notice 2026-05: HSA changes under the One Big Beautiful Bill Act", url: "https://www.irs.gov/pub/irs-drop/n-26-05.pdf" },
    { label: "IRS Publication 969: Health Savings Accounts and Other Tax-Favored Health Plans", url: "https://www.irs.gov/publications/p969" },
    { label: "IRS: About Form 8889", url: "https://www.irs.gov/forms-pubs/about-form-8889" },
  ],
  content: {
    introduction: "A health savings account (HSA) offers a rare triple tax benefit: contributions are deductible (or pre-tax through payroll), growth is tax-free, and withdrawals for qualified medical expenses are tax-free. Unused money rolls over every year and can be invested, which makes an HSA a strong long-term savings account as well as a way to pay medical bills. The 2025 tax law also widened who can open one.",
    sections: [
      {
        heading: "2026 limits",
        body: [
          "For 2026, you can contribute up to $4,400 if you have self-only coverage under a qualifying high-deductible health plan (HDHP), or $8,750 with family coverage. If you're 55 or older, you can add a $1,000 catch-up contribution. The limit includes everything going into the account, from you and your employer.",
          "To be an HDHP in 2026, a plan generally needs a deductible of at least $1,700 (self-only) or $3,400 (family), with out-of-pocket costs capped at $8,500 or $17,000.",
        ],
      },
      {
        heading: "Who's eligible, including the new rules",
        body: [
          "You must be covered by a qualifying high-deductible plan, have no other disqualifying health coverage, not be enrolled in Medicare, and not be claimed as someone else's dependent.",
          "The One Big Beautiful Bill Act expanded eligibility from 2026. Bronze and catastrophic plans available through an ACA marketplace now count as HSA-compatible, even if they don't meet the usual HDHP limits. Enrolling in certain direct primary care arrangements no longer stops you contributing, and the monthly fees can be paid from the HSA. Telehealth before the deductible is permanently allowed.",
          "If you're eligible for only part of the year, the limit is generally prorated by month, unless you use the last-month rule and stay eligible through the following year.",
        ],
        tip: "Self-employed people buying insurance on the marketplace should take a fresh look: a bronze plan plus an HSA can now combine a lower premium with a tax-deductible savings account.",
      },
      {
        heading: "Deadlines and reporting",
        body: [
          "You can make contributions for 2026 until the tax filing deadline, April 15, 2027, but extensions don't extend it. Tell the HSA provider which year a contribution is for.",
          "Report contributions and withdrawals on Form 8889 with your return. Payroll contributions show on your W-2 (box 12, code W). Contributions you make directly are deducted on your return, even if you don't itemize.",
          "Contributing more than the limit triggers a 6% excise tax each year the excess stays in the account, so withdraw any excess before your filing deadline.",
        ],
      },
      {
        heading: "Withdrawals",
        body: [
          "Withdrawals for qualified medical expenses for you, your spouse and dependents are tax-free at any age: deductibles, prescriptions, dental and vision care and more. You can reimburse yourself years later for expenses incurred after the HSA was opened, as long as you keep the receipts.",
          "Withdrawals for anything else before 65 are taxable income plus a 20% penalty. After 65, non-medical withdrawals are taxed as income with no penalty, like a traditional IRA.",
          "Once you enroll in Medicare you can't contribute any more, but you can keep using the balance.",
        ],
      },
      {
        heading: "State taxes",
        body: [
          "Most states follow the federal treatment, but not all. California doesn't recognize HSAs: contributions aren't deductible for California and earnings are taxed each year. See [California income tax](/blogs/us-california-income-tax).",
          "For other self-employed deductions, see our list of [20 deductions freelancers miss](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the HSA contribution limit for 2026?",
        answer: "$4,400 for self-only coverage and $8,750 for family coverage, plus a $1,000 catch-up contribution if you're 55 or older.",
      },
      {
        question: "What is the deadline to contribute to an HSA for 2026?",
        answer: "April 15, 2027, the federal filing deadline. Filing an extension doesn't extend the HSA contribution deadline.",
      },
      {
        question: "Can I have an HSA with a bronze marketplace plan?",
        answer: "From 2026, yes. The 2025 tax law treats bronze and catastrophic plans available through an ACA marketplace as HSA-compatible.",
      },
      {
        question: "What happens if I use HSA money for non-medical expenses?",
        answer: "Before 65, the withdrawal is taxable income plus a 20% penalty. After 65, it's taxable income with no penalty.",
      },
    ],
  },
};
