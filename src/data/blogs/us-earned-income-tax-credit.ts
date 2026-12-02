import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const earnedIncomeTaxCreditPost: BlogPost = {
  id: "14",
  slug: "us-earned-income-tax-credit",
  title: "Earned Income Tax Credit (EITC) for 2026: Income Limits and How to Claim",
  excerpt: "The 2026 EITC is worth up to $8,231. See the income limits for every family size, the qualifying child and investment income rules, and why EITC refunds can't arrive before mid-February.",
  category: "Tax Deductions",
  tags: ["EITC", "Earned Income Tax Credit", "Refundable Credits", "Qualifying Child", "Tax Refund", "2026 Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-claiming-dependents",
    "us-head-of-household-filing-status",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "EITC 2026: Income Limits, Maximum Credit up to $8,231",
    metaDescription: "2026 EITC: maximum credit from $664 to $8,231, income limits for 0 to 3+ children, the $12,200 investment income cap and when EITC refunds arrive.",
    keywords: [
      "earned income tax credit",
      "eitc income limits 2026",
      "eitc qualifying child",
      "eitc refund date",
      "eitc 2026 table",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Maximum 2026 EITC: $664 with no children, $4,427 with one child, $7,316 with two and $8,231 with three or more.",
    "The credit ends at $19,540 to $62,974 of income for single and head of household filers, and $26,820 to $70,244 for married couples filing jointly, depending on the number of children.",
    "Investment income above $12,200 rules you out entirely, even by $1.",
    "The IRS can't issue a refund that includes the EITC before mid-February, so expect it later than other refunds.",
  ],
  sources: [
    { label: "IRS Revenue Procedure 2025-32, section 4.06", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS: Tax inflation adjustments for tax year 2026", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
    { label: "IRS: Who qualifies for the earned income tax credit", url: "https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/who-qualifies-for-the-earned-income-tax-credit-eitc" },
    { label: "IRS: Qualifying child rules", url: "https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/qualifying-child-rules" },
  ],
  content: {
    introduction: "The earned income tax credit is one of the largest federal credits for working people with low to moderate incomes. It is refundable, so it can produce a refund even if you owe no income tax. The IRS has long estimated that a significant share of eligible workers don't claim it, often because they don't file or don't realize they qualify. These are the 2026 figures you will use on the return you file in 2027.",
    sections: [
      {
        heading: "How much the 2026 EITC is worth",
        body: [
          "The maximum credit depends on how many qualifying children you have: $664 with none, $4,427 with one, $7,316 with two, and $8,231 with three or more.",
          "The credit grows with your earnings until it reaches the maximum, stays flat for a range, then shrinks as income rises. You reach the maximum at earned income of $8,680 with no children, $13,020 with one child and $18,290 with two or more.",
        ],
      },
      {
        heading: "2026 income limits",
        body: [
          "Single, head of household and qualifying surviving spouse filers: the credit starts to shrink above $10,860 of income with no children, or $23,890 with children. It reaches zero at $19,540 with no children, $51,593 with one child, $58,629 with two and $62,974 with three or more.",
          "Married filing jointly: the credit starts to shrink above $18,140 with no children, or $31,160 with children. It reaches zero at $26,820 with no children, $58,863 with one child, $65,899 with two and $70,244 with three or more.",
          "The test uses the larger of your earned income and your adjusted gross income, so interest, unemployment or other income can push you past the limit even when your wages are under it.",
        ],
        tip: "The phase-out is gradual, so being near a limit usually means a smaller credit, not none. The investment income cap is different: it is a cliff.",
      },
      {
        heading: "Basic rules everyone must meet",
        body: [
          "You must have earned income from a job or self-employment. You, your spouse if filing jointly, and any qualifying child you claim need a Social Security number valid for employment, issued by the due date of the return (including extensions). You must be a US citizen or resident alien for the whole year.",
          "Your investment income (interest, dividends, capital gains, net rental and royalty income, and some passive income) must be $12,200 or less for 2026. You can't claim the credit if you file Form 2555 to exclude foreign earned income.",
          "Married people who file separately can still claim the EITC if they lived apart from their spouse for the last six months of the year, or are legally separated and not living together at year-end, and have a qualifying child who lived with them for more than half the year.",
        ],
      },
      {
        heading: "Qualifying child rules",
        body: [
          "A qualifying child for the EITC must pass four tests. Relationship: your child, stepchild, foster child, sibling, half-sibling or stepsibling, or a descendant of any of them. Age: under 19 at the end of the year, under 24 and a full-time student for at least five months, or any age if permanently and totally disabled. Residency: lived with you in the United States for more than half the year. Joint return: generally hasn't filed a joint return for the year.",
          "Unlike the dependency rules, the EITC has no support test. If a child qualifies for more than one person, tie-breaker rules decide who claims them; see [who you can claim as a dependent](/blogs/us-claiming-dependents).",
        ],
      },
      {
        heading: "Without a qualifying child",
        body: [
          "Workers with no qualifying child can claim the smaller credit (up to $664) if they are at least 25 and under 65 at the end of the year, lived in the United States for more than half the year, and can't be claimed as a dependent or as a qualifying child on anyone else's return.",
        ],
      },
      {
        heading: "How to claim it and when the refund arrives",
        body: [
          "Claim the credit on Form 1040. If you claim it with a qualifying child, attach Schedule EIC. Tax software and preparers work out the amount for you, and filing with a [head of household](/blogs/us-head-of-household-filing-status) status, where you qualify, often goes together with the claim.",
          "Under the PATH Act, the IRS cannot issue a refund that includes the EITC or the additional child tax credit before mid-February, even if you file in January. The whole refund is held, not just the credit. The IRS usually says most of these refunds arrive by early March for people who choose direct deposit and have no other problems on their return.",
          "If the IRS denies or reduces your EITC after an audit, you may have to file Form 8862 the next time you claim it. Claims denied for reckless or intentional disregard of the rules can be barred for two years, and fraudulent claims for ten.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the maximum EITC for 2026?",
        answer: "$8,231 for three or more qualifying children, $7,316 for two, $4,427 for one and $664 with no qualifying children.",
      },
      {
        question: "What is the EITC income limit for 2026?",
        answer: "It depends on filing status and family size. The credit reaches zero between $19,540 (no children) and $62,974 (three or more) for single and head of household filers, and between $26,820 and $70,244 for married couples filing jointly.",
      },
      {
        question: "When will I get my EITC refund?",
        answer: "The IRS cannot release refunds that include the EITC before mid-February. Many arrive by early March with e-filing and direct deposit, if the return has no other issues.",
      },
      {
        question: "Can I get the EITC if I'm self-employed?",
        answer: "Yes. Net earnings from self-employment count as earned income. Keep good records, because self-employment income is one of the areas the IRS checks most when reviewing EITC claims.",
      },
    ],
  },
};
