import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form941Vs940Post: BlogPost = {
  id: "78",
  slug: "us-form-941-vs-940",
  title: "Form 941 vs Form 940: Quarterly and Annual Payroll Tax Returns",
  excerpt: "Every employer files Form 941 each quarter and Form 940 once a year. What each return covers, the deadlines, how they reconcile to deposits and W-2s, common errors, and how to fix a mistake with Form 941-X.",
  category: "Small Business",
  tags: ["Form 941", "Form 940", "Payroll Tax Returns", "FUTA", "Employers", "Form 941-X"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-payroll-taxes-explained",
    "us-s-corp-owner-payroll",
    "us-business-tax-deadlines",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Form 941 vs Form 940: Payroll Tax Returns Explained",
    metaDescription: "Form 941 vs Form 940: what each payroll return reports, 2026-27 due dates, reconciling with deposits and W-2s, common errors and fixing them with 941-X.",
    keywords: [
      "form 941",
      "form 940",
      "form 941 vs 940",
      "form 941 due dates",
      "form 941-x",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Form 941 is the quarterly return for withheld income tax and Social Security and Medicare; it's due April 30, July 31, October 31 and January 31.",
    "Form 940 is the annual return for federal unemployment tax (FUTA), due January 31, or February 10 if all FUTA was deposited on time.",
    "Both returns report taxes you should already have deposited. The return totals must match your deposits and, at year-end, your W-2s.",
    "Errors on a filed 941 are corrected with Form 941-X; errors on Form 940 with an amended Form 940.",
  ],
  sources: [
    { label: "IRS: About Form 941", url: "https://www.irs.gov/forms-pubs/about-form-941" },
    { label: "IRS: About Form 940", url: "https://www.irs.gov/forms-pubs/about-form-940" },
    { label: "IRS: About Form 941-X", url: "https://www.irs.gov/forms-pubs/about-form-941-x" },
    { label: "IRS: Publication 15 (Circular E), Employer's Tax Guide", url: "https://www.irs.gov/publications/p15" },
  ],
  content: {
    introduction: "Once you have employees, two federal payroll returns become part of your calendar: Form 941 every quarter and Form 940 every year. They're often confused, but they cover different taxes on different schedules. Both report taxes that should already have been deposited, so the returns are mainly a reconciliation: the IRS compares what you report with what you paid and what you report on W-2s.",
    sections: [
      {
        heading: "Form 941: the quarterly return",
        body: [
          "Form 941 reports, for each calendar quarter: wages paid, federal income tax withheld, both the employee and employer shares of Social Security and Medicare, Additional Medicare tax withheld, adjustments (such as for sick pay or rounding), and your total deposits.",
          "Due dates: April 30 (January to March), July 31 (April to June), October 31 (July to September) and January 31 (October to December). If you made all deposits on time, you get an extra 10 days.",
          "Semiweekly depositors, and monthly depositors who had a $100,000 next-day deposit, also file Schedule B, which shows tax liability by payday.",
          "Very small employers that the IRS has notified to do so file Form 944 once a year instead. Our [payroll taxes guide](/blogs/us-payroll-taxes-explained) explains the rates and deposit schedules behind these figures.",
        ],
      },
      {
        heading: "Form 940: the annual FUTA return",
        body: [
          "Form 940 reports federal unemployment tax: 6% on the first $7,000 of each employee's wages, reduced by a credit of up to 5.4% for state unemployment tax paid on time, for a typical net rate of 0.6%.",
          "Employers in credit-reduction states (states with outstanding federal unemployment loans) complete Schedule A, which adds the reduction to their FUTA. The final list for a year is published in November.",
          "You must file Form 940 if you paid wages of $1,500 or more in any calendar quarter, or had at least one employee for some part of a day in 20 or more different weeks. Different rules apply to household and farm employers.",
          "Due date: January 31 (January 31, 2027 for 2026), or February 10 if all FUTA was deposited when due. FUTA is deposited quarterly once the liability exceeds $500.",
        ],
      },
      {
        heading: "Side by side",
        body: [
          "Taxes covered: 941 covers withheld income tax plus Social Security and Medicare; 940 covers only FUTA. Who pays: 941 includes amounts withheld from employees and the employer's share; FUTA is paid only by the employer. Frequency: 941 quarterly; 940 annually. Wage base: Social Security applies up to $184,500 per employee in 2026 and Medicare has no cap; FUTA applies only to the first $7,000.",
          "Corporate officers, including [S corp owners on payroll](/blogs/us-s-corp-owner-payroll), are generally employees for both returns.",
        ],
      },
      {
        heading: "Reconciling the returns",
        body: [
          "Deposits: each 941's total tax should equal the deposits for that quarter (unless you're paying a small balance with the return). Differences trigger IRS notices for under-deposits or unapplied payments.",
          "Year-end: the four 941s together must match the totals on the W-2s and Form W-3 you file with the Social Security Administration. The IRS and SSA compare them, and mismatches lead to correspondence.",
          "State: your state unemployment wages and payments feed Form 940's credit, so late state payments can reduce the credit and increase FUTA.",
        ],
        tip: "Before filing the fourth-quarter 941, add up all four quarters and compare them with your draft W-2 totals. Fixing a difference before you file is far easier than amending afterwards.",
      },
      {
        heading: "Fixing mistakes",
        body: [
          "Form 941-X corrects a previously filed 941: you report the correct figures, the originally reported figures and the difference, and explain the correction. Underreported tax is generally paid when the 941-X is filed; overreported tax can be credited or refunded. Corrections must generally be made within the period of limitations, usually three years.",
          "Form 940 has no separate correction form; you file a new Form 940 for the year with the amended return box checked.",
          "If an error also affects employees' W-2s, file Forms W-2c and W-3c as well.",
        ],
      },
      {
        heading: "Penalties",
        body: [
          "Late filing: 5% of the unpaid tax per month, up to 25%. Late payment: 0.5% per month. Late deposits carry separate failure-to-deposit penalties of 2% to 15%. And unpaid withheld taxes can be assessed personally against responsible owners and officers through the trust fund recovery penalty. Put both returns on your [business tax calendar](/blogs/us-business-tax-deadlines).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the difference between Form 941 and Form 940?",
        answer: "Form 941 is a quarterly return for withheld income tax and Social Security and Medicare. Form 940 is an annual return for federal unemployment tax, which only the employer pays.",
      },
      {
        question: "When is Form 941 due?",
        answer: "April 30, July 31, October 31 and January 31 for the preceding quarter, with 10 extra days if all deposits were made on time.",
      },
      {
        question: "When is Form 940 due?",
        answer: "January 31 for the previous year, or February 10 if all FUTA tax was deposited on time.",
      },
      {
        question: "How do I correct a filed Form 941?",
        answer: "File Form 941-X for the quarter, showing the original and corrected amounts and explaining the change. Also correct affected W-2s with Form W-2c.",
      },
    ],
  },
};
