import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const freeTaxFilingOptionsPost: BlogPost = {
  id: "114",
  slug: "us-free-tax-filing-options",
  title: "Free Tax Filing Options for 2027, and When a Paid Preparer Is Worth It",
  excerpt: "IRS Direct File is gone, but there are still free ways to file a federal return: IRS Free File, fillable forms, VITA and TCE, MilTax and free tiers of commercial software. Who qualifies for each, and the situations where paying a professional usually pays off.",
  category: "IRS Updates",
  tags: ["Free Tax Filing", "IRS Free File", "VITA", "Direct File", "Tax Preparer", "Filing Season"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-individual-tax-return-guide",
    "us-tax-documents-checklist",
    "us-tax-refund-delayed",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Free Tax Filing Options for 2027 and When to Hire a Pro",
    metaDescription: "Free ways to file 2026 taxes after Direct File ended: IRS Free File, fillable forms, VITA, TCE and MilTax, plus when a paid preparer is worth it.",
    keywords: [
      "free tax filing",
      "irs free file",
      "direct file ended",
      "vita free tax help",
      "should i hire a tax preparer",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "IRS Direct File was discontinued and wasn't offered in the 2026 filing season; the IRS hasn't set a date to bring it back.",
    "IRS Free File offers free guided software from partner companies for taxpayers under an AGI limit ($89,000 in the 2026 season), and Free File Fillable Forms for anyone.",
    "VITA and TCE offer free in-person preparation for people with moderate incomes, disabilities, limited English or those 60 and older; MilTax serves the military community.",
    "Self-employment, rental property, multi-state moves, foreign income and IRS problems are the usual points where a professional preparer earns their fee.",
  ],
  sources: [
    { label: "IRS: Free File", url: "https://www.irs.gov/filing/free-file-do-your-federal-taxes-for-free" },
    { label: "IRS: Free tax return preparation for qualifying taxpayers (VITA/TCE)", url: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers" },
    { label: "Kiplinger: A free tax filing option has disappeared for 2026", url: "https://www.kiplinger.com/taxes/a-free-tax-filing-option-just-disappeared" },
    { label: "Military OneSource: MilTax", url: "https://www.militaryonesource.mil/financial-legal/taxes/miltax-military-tax-services/" },
  ],
  content: {
    introduction: "Many Americans can file their federal return for free. The options changed for the 2026 filing season, when the IRS dropped its own Direct File program, but several free routes remain for 2026 returns filed in early 2027. The right choice depends on your income and how complicated your return is, and for some returns the free route costs more in missed deductions or errors than a preparer's fee.",
    sections: [
      {
        heading: "What happened to Direct File",
        body: [
          "Direct File, the IRS's own free online filing tool, ran as a pilot in 2024 and in 25 states in 2025. In late 2025 the IRS told participating states it would not be available in the 2026 filing season and that no future launch date had been set. Unless that changes, it won't be an option for 2026 returns.",
        ],
      },
      {
        heading: "IRS Free File",
        body: [
          "Guided software: the IRS partners with private tax software companies to offer free federal filing to taxpayers below an AGI limit, which was $89,000 for returns filed in 2026. The limit for the 2027 season is announced when Free File opens in January. Each partner sets additional criteria such as age or state, and some include a free state return. Start from the IRS Free File page, not the company's own site, to get the free version.",
          "Free File Fillable Forms: electronic versions of IRS forms available to anyone, regardless of income. They do basic math but give little guidance, so they suit people who could prepare a paper return themselves.",
        ],
      },
      {
        heading: "Free in-person help",
        body: [
          "VITA (Volunteer Income Tax Assistance): IRS-certified volunteers prepare basic returns for free for people with moderate incomes (under an income limit the IRS sets each year), people with disabilities and limited-English speakers. Many sites can file returns claiming the earned income and child tax credits.",
          "TCE (Tax Counseling for the Elderly): free help for people 60 and older, with a focus on pensions and retirement issues; AARP Tax-Aide runs many sites.",
          "MilTax: free tax software and consultations for service members, eligible veterans and families through the Department of Defense.",
          "These programs usually don't handle complex self-employment, rental property or foreign income.",
        ],
      },
      {
        heading: "Commercial free tiers",
        body: [
          "Most commercial software has a free tier for simple returns: W-2 income, standard deduction, and sometimes the child tax credit and EITC. They typically charge once you add a 1099-NEC, investments, itemized deductions or a state return, and upgrade prompts are frequent. Compare the cost against Free File eligibility before starting.",
        ],
        tip: "Whatever you use, gather all your forms first (W-2s, 1099s, 1098s and last year's return); see our [tax documents checklist](/blogs/us-tax-documents-checklist). Most errors and amended returns come from a form that arrived late.",
      },
      {
        heading: "When a paid preparer is worth it",
        body: [
          "Self-employment or a side business: Schedule C, quarterly estimates, home office, vehicle and QBI calculations, and planning that can save more than the fee.",
          "Rental property, the sale of a home or business, stock compensation, or large capital gains.",
          "A move between states, income from several states, or foreign income, accounts or residency, including FBAR and Form 8938 obligations.",
          "IRS letters, unfiled years, an audit or a balance you can't pay, where representation matters.",
          "Major life changes: marriage, divorce, a death in the family, or new dependents.",
          "Check credentials: CPAs, enrolled agents and attorneys can represent you before the IRS in any matter. Every paid preparer must have a PTIN and sign the return. Avoid anyone who bases the fee on the size of your refund or won't sign.",
          "Our [individual tax return guide](/blogs/us-individual-tax-return-guide) explains what a complete return involves, and [where's my refund](/blogs/us-tax-refund-delayed) covers what to expect after filing.",
        ],
      },
    ],
    faq: [
      {
        question: "Is IRS Direct File available for 2026 taxes?",
        answer: "No. The IRS discontinued Direct File, said it would not be available in the 2026 filing season, and has set no date for its return.",
      },
      {
        question: "Who qualifies for IRS Free File?",
        answer: "Guided Free File software is available to taxpayers under an AGI limit set each season ($89,000 in 2026), subject to each partner's criteria. Free File Fillable Forms are available to everyone.",
      },
      {
        question: "What is VITA?",
        answer: "Volunteer Income Tax Assistance: free tax preparation by IRS-certified volunteers for people with moderate incomes, people with disabilities and limited-English speakers.",
      },
      {
        question: "When should I pay for a tax preparer?",
        answer: "When you have self-employment income, rental property, a home or business sale, multi-state or foreign income, or IRS problems, where professional advice is likely to save more than the fee.",
      },
    ],
  },
};
