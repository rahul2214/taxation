import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const claimingDependentsPost: BlogPost = {
  id: "15",
  slug: "us-claiming-dependents",
  title: "Who Can You Claim as a Dependent? Rules and What Each Is Worth",
  excerpt: "Qualifying child or qualifying relative? The tests for each, the tie-breaker rules when two people could claim the same person, and what a dependent is worth in 2026: up to $2,200 per child, $500 for other dependents and more.",
  category: "Tax Deductions",
  tags: ["Dependents", "Qualifying Child", "Qualifying Relative", "Child Tax Credit", "Credit for Other Dependents", "Form 8332"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-head-of-household-filing-status",
    "us-earned-income-tax-credit",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Who Can I Claim as a Dependent? 2026 IRS Rules",
    metaDescription: "Who can you claim as a dependent in 2026? Qualifying child and relative tests, the $5,300 income limit, tie-breaker rules and what each dependent is worth.",
    keywords: [
      "who can i claim as a dependent",
      "qualifying relative",
      "qualifying child",
      "credit for other dependents",
      "dependent gross income limit 2026",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A dependent is either a qualifying child or a qualifying relative, and each has its own tests.",
    "A qualifying relative must have 2026 gross income under $5,300, and you must provide more than half of their support.",
    "A child under 17 with a valid SSN can be worth up to $2,200 through the child tax credit (up to $1,700 refundable). Other dependents are worth up to $500.",
    "When two people could claim the same child, tie-breaker rules decide: a parent wins over a non-parent, and between parents, the one the child lived with longer.",
  ],
  sources: [
    { label: "IRS Publication 501: Dependents, Standard Deduction and Filing Information", url: "https://www.irs.gov/publications/p501" },
    { label: "IRS Revenue Procedure 2025-32 (2026 amounts)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS: Child tax credit", url: "https://www.irs.gov/credits-deductions/individuals/child-tax-credit" },
    { label: "IRS: About Form 8332", url: "https://www.irs.gov/forms-pubs/about-form-8332" },
  ],
  content: {
    introduction: "Claiming a dependent no longer gives you a personal exemption, but it still unlocks some of the most valuable parts of a return: the child tax credit, the credit for other dependents, head of household status and the dependent care credit. The rules decide not just whether someone is your dependent, but whether they are a qualifying child or a qualifying relative, and that changes what the claim is worth.",
    sections: [
      {
        heading: "Rules that apply to every dependent",
        body: [
          "You can't claim a dependent if someone else can claim you as a dependent. A dependent generally can't file a joint return for the year, except only to claim a refund. They must be a US citizen, US national or resident alien, or a resident of Canada or Mexico (with a narrow exception for some adopted children).",
          "Every dependent needs a taxpayer identification number on your return: a Social Security number, an ITIN or an adoption taxpayer identification number. The child tax credit requires the child to have a Social Security number valid for employment, and since 2025 you (or at least one spouse on a joint return) need one too.",
        ],
      },
      {
        heading: "Qualifying child: the five tests",
        body: [
          "Relationship: your son, daughter, stepchild, eligible foster child, brother, sister, half-sibling or stepsibling, or a descendant of any of them, such as a grandchild, niece or nephew.",
          "Age: under 19 at the end of 2026, or under 24 and a full-time student for at least five months of the year, or any age if permanently and totally disabled. The child must also be younger than you (or your spouse, if filing jointly), unless disabled.",
          "Residency: the child lived with you for more than half the year. Temporary absences for school, medical care or military service count as time at home, and a child born or who died during the year counts if they lived with you for the time they were alive. Support: the child did not provide more than half of their own support. Joint return: the child didn't file a joint return, other than only to claim a refund.",
        ],
      },
      {
        heading: "Qualifying relative: the four tests",
        body: [
          "Not a qualifying child: the person isn't your qualifying child or anyone else's. Relationship or household: they are related to you in one of the ways the IRS lists (for example a parent, grandparent, child, sibling, aunt, uncle, niece, nephew or in-law), or they lived with you as a member of your household for the entire year.",
          "Gross income: their gross income for 2026 is less than $5,300. Nontaxable income, such as most Social Security benefits for a low-income parent, doesn't count toward this limit. Support: you provided more than half of their total support for the year.",
        ],
        tip: "If siblings share the cost of supporting a parent and no one pays more than half, one of them can still claim the parent with a multiple support agreement (Form 2120), as long as the group pays more than half and the claimant pays more than 10%.",
      },
      {
        heading: "What each dependent is worth in 2026",
        body: [
          "Child tax credit: up to $2,200 for each qualifying child under 17 at the end of the year with a valid Social Security number. If the credit is more than your tax, up to $1,700 per child can be refunded as the additional child tax credit. The credit is reduced by $50 for each $1,000 of modified adjusted gross income above $200,000, or $400,000 on a joint return. See our [child tax credit guide](/blogs/us-child-tax-credit).",
          "Credit for other dependents: up to $500 for each dependent who doesn't qualify for the child tax credit, such as a 17- or 18-year-old, a college student under 24, a dependent parent, or a child with an ITIN instead of a Social Security number.",
          "Dependents can also support [head of household](/blogs/us-head-of-household-filing-status) status, the child and dependent care credit for care while you work, and the [earned income tax credit](/blogs/us-earned-income-tax-credit), which uses its own qualifying child rules.",
        ],
      },
      {
        heading: "Tie-breaker rules and divorced parents",
        body: [
          "Only one person can claim a given child. If a child meets the tests for more than one person, a parent wins over a non-parent. If both parents claim and don't file jointly, the parent the child lived with for more nights wins; if the nights are equal, the parent with the higher adjusted gross income wins. A non-parent can only claim the child if their AGI is higher than that of any parent who could claim the child.",
          "For divorced or separated parents, the custodial parent (the one the child lived with for more nights) can sign Form 8332 to release the claim to the other parent. The noncustodial parent then claims the child tax credit or credit for other dependents. The custodial parent keeps the right to head of household status, the earned income tax credit and the dependent care credit, which the form can't transfer.",
        ],
        tip: "A divorce decree alone isn't enough for the IRS. The noncustodial parent needs the custodial parent's signed release, on Form 8332 or an equivalent written statement, attached to the return.",
      },
    ],
    faq: [
      {
        question: "Can I claim my girlfriend or boyfriend as a dependent?",
        answer: "Possibly, as a qualifying relative, if they lived with you all year as a member of your household, had 2026 gross income under $5,300, you provided more than half their support, and the relationship doesn't violate local law.",
      },
      {
        question: "Can I claim my parents as dependents?",
        answer: "Yes, if your parent's 2026 gross income was under $5,300 and you paid more than half of their support. Your parent doesn't need to live with you.",
      },
      {
        question: "How much is the child tax credit for 2026?",
        answer: "Up to $2,200 per qualifying child under 17, with up to $1,700 per child refundable. It phases out above $200,000 of modified AGI, or $400,000 for joint filers.",
      },
      {
        question: "Can I claim a college student as a dependent?",
        answer: "Yes, as a qualifying child if they are under 24 at year-end, a full-time student for at least five months, and meet the other tests. They are too old for the child tax credit but can qualify you for the $500 credit for other dependents.",
      },
    ],
  },
};
