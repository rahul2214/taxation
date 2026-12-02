import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const plan529TaxBenefitsPost: BlogPost = {
  id: "100",
  slug: "us-529-plan-tax-benefits",
  title: "529 Plans: Tax Benefits, Limits and Newer Uses",
  excerpt: "529 plans grow tax-free for education, and the 2025 tax law widened what they can pay for. How the tax benefits work, contribution and gift limits, the new $20,000 K-12 limit and expanded expenses, credential programs, and Roth IRA rollovers.",
  category: "Retirement & Planning",
  tags: ["529 Plan", "Education Savings", "K-12", "Roth Rollover", "Gift Tax", "College Savings"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-child-tax-credit",
    "us-hsa-tax-rules",
    "backdoor-roth-ira-high-earner-guide",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "529 Plans: Tax Benefits, Limits and New Uses (2026)",
    metaDescription: "529 plan tax benefits for 2026: tax-free growth, the $19,000 gift limit and superfunding, the new $20,000 K-12 limit, credentials and Roth rollovers.",
    keywords: [
      "529 plan tax benefits",
      "529 plan k-12 20000",
      "529 plan contribution limits 2026",
      "529 to roth ira rollover",
      "529 superfunding",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Earnings in a 529 plan grow tax-free, and withdrawals for qualified education expenses are tax-free federally; many states also give a deduction or credit for contributions.",
    "From 2026, up to $20,000 per beneficiary per year can be used for K-12 expenses, up from $10,000, and the list of K-12 expenses now goes beyond tuition.",
    "Since July 2025, 529s can also pay for recognized postsecondary credential and licensing programs.",
    "Contributions are gifts: $19,000 per donor per beneficiary for 2026 avoids gift tax filing, or $95,000 using five-year front-loading.",
  ],
  sources: [
    { label: "IRS: 529 plans questions and answers", url: "https://www.irs.gov/newsroom/529-plans-questions-and-answers" },
    { label: "J.P. Morgan: New 529 plan rules for 2026", url: "https://www.jpmorgan.com/insights/wealth-planning/education-planning/new-529-plan-rules-2026" },
    { label: "my529: Qualified education expenses expand with recent legislation", url: "https://my529.org/2025/12/qualified-education-expenses-expand-with-recent-legislation-2/" },
    { label: "IRS: Publication 970, Tax Benefits for Education", url: "https://www.irs.gov/publications/p970" },
  ],
  content: {
    introduction: "A 529 plan is a state-sponsored investment account for education. Contributions aren't deductible federally, but the growth is never taxed if the money is spent on qualified education costs. For years that mostly meant college. Recent laws have made 529s more flexible: more K-12 costs, trade credentials, student loan payments, and even rolling unused money into a Roth IRA.",
    sections: [
      {
        heading: "The tax benefits",
        body: [
          "Federal: investment earnings grow tax-deferred, and withdrawals used for qualified education expenses are tax-free.",
          "State: more than 30 states offer a state income tax deduction or credit for contributions, usually only for their own state's plan, though a few give it for any plan. Rules and limits vary widely; check your state.",
          "Non-qualified withdrawals: the earnings portion is taxed as ordinary income plus a 10% penalty, with exceptions for scholarships (up to the scholarship amount), death or disability, and attendance at a US military academy. The contributions themselves come back tax-free.",
        ],
      },
      {
        heading: "What 529 money can pay for",
        body: [
          "College and graduate school: tuition, fees, books, supplies and required equipment, computers and internet access, and room and board for students enrolled at least half-time (up to the school's cost-of-attendance allowance).",
          "K-12: from 2026, up to $20,000 per beneficiary per year, doubled from $10,000. Since July 5, 2025, qualifying K-12 costs include not only tuition at public, private or religious schools but also curriculum and instructional materials, online educational materials, tutoring, standardized test fees, dual enrollment fees and educational therapies for students with disabilities.",
          "Credentials and licenses: since July 5, 2025, costs of recognized postsecondary credential programs, such as trade, technical and professional licensing programs, and the fees for obtaining and maintaining those credentials.",
          "Apprenticeships and student loans: registered apprenticeship costs, and up to $10,000 (lifetime per person) of student loan repayments.",
          "State tax treatment of the K-12 and newer uses doesn't always follow federal rules, so a federally qualified withdrawal can still be taxable, or trigger recapture of a past deduction, in some states.",
        ],
      },
      {
        heading: "Contribution and gift limits",
        body: [
          "There's no annual federal contribution limit, but plans set lifetime maximums per beneficiary, often $300,000 to $600,000 or more.",
          "Contributions are completed gifts to the beneficiary. For 2026, gifts up to the $19,000 annual exclusion per donor per beneficiary need no gift tax return. A married couple can give $38,000.",
          "Superfunding: you can contribute up to five years of annual exclusions at once ($95,000 per donor, $190,000 per couple, for 2026) and elect on Form 709 to spread it over five years. Additional gifts to that beneficiary within the five years use your lifetime exemption.",
        ],
        tip: "Grandparent-owned 529s no longer reduce financial aid on the FAFSA, which makes them a useful way for grandparents to help while also moving money out of their estates.",
      },
      {
        heading: "Rolling over to a Roth IRA",
        body: [
          "Since 2024, a 529 beneficiary can roll unused funds into their own Roth IRA: up to $35,000 over their lifetime, subject to the annual Roth contribution limit, if the account has been open at least 15 years. Contributions and earnings from the last five years can't be rolled. The beneficiary needs earned income at least equal to the rollover, but the Roth income limits don't apply.",
          "Other options for leftover money: change the beneficiary to another family member without tax, or roll into an ABLE account for a beneficiary with a disability.",
        ],
      },
      {
        heading: "529s alongside other benefits",
        body: [
          "Coordinate with education credits: you can't use the same expenses for both a tax-free 529 withdrawal and the American Opportunity or Lifetime Learning credit. Families often pay the first $4,000 of tuition from other funds to claim the full American Opportunity credit, and use the 529 for the rest.",
          "For other family tax benefits, see our [child tax credit guide](/blogs/us-child-tax-credit); for another tax-free savings account, see our [HSA guide](/blogs/us-hsa-tax-rules).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the K-12 limit for 529 plans in 2026?",
        answer: "Up to $20,000 per beneficiary per year for qualified K-12 expenses, up from $10,000 before 2026.",
      },
      {
        question: "Are 529 contributions tax-deductible?",
        answer: "Not federally. Many states offer a deduction or credit for contributions, usually to their own state's plan.",
      },
      {
        question: "How much can I put in a 529 without gift tax?",
        answer: "$19,000 per beneficiary for 2026 ($38,000 for a married couple), or up to five years' worth at once ($95,000 per donor) with a five-year election on Form 709.",
      },
      {
        question: "Can I roll a 529 into a Roth IRA?",
        answer: "Yes, up to $35,000 over the beneficiary's lifetime if the account has been open at least 15 years, within the annual Roth contribution limit and the beneficiary's earned income.",
      },
    ],
  },
};
