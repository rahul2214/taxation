import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const employeeRetentionCreditReviewPost: BlogPost = {
  id: "120",
  slug: "us-employee-retention-credit-review",
  title: "Employee Retention Credit Claims: IRS Reviews, Withdrawals and Recapture",
  excerpt: "Years after the pandemic, Employee Retention Credit claims are still being reviewed, disallowed and audited. What the 2025 tax law changed, which late 2021 claims are now barred, the six-year audit window, what to do with a disallowance letter, and income tax effects.",
  category: "IRS Updates",
  tags: ["Employee Retention Credit", "ERC", "IRS Audit", "ERC Disallowance", "Payroll Credits", "Amended Returns"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-audit-small-business",
    "us-irs-letter-guide",
    "us-form-941-vs-940",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "Employee Retention Credit Claims: IRS Reviews and Recapture",
    metaDescription: "ERC in 2026: claims barred by the 2025 law, the six-year audit window for late 2021, responding to disallowance letters and amended returns.",
    keywords: [
      "employee retention credit",
      "erc disallowance letter",
      "erc audit",
      "erc claims filed after january 31 2024",
      "erc statute of limitations",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "The deadlines to claim the ERC have passed: April 15, 2024 for 2020 quarters and April 15, 2025 for 2021 quarters.",
    "Under the 2025 tax law, the IRS can't allow or refund ERC claims for the third and fourth quarters of 2021 that were filed after January 31, 2024, unless they were paid before July 4, 2025.",
    "The IRS has six years to assess ERC for the third and fourth quarters of 2021, so businesses that received those credits can still be audited.",
    "A business that received the ERC must reduce its wage deduction for the same year, usually by amending its income tax return.",
  ],
  sources: [
    { label: "IRS: Employee Retention Credit", url: "https://www.irs.gov/coronavirus/employee-retention-credit" },
    { label: "EY Tax News: New FAQs on employee retention credits under OBBBA", url: "https://taxnews.ey.com/news/2025-2229-new-faqs-on-employee-retention-credits-seek-to-clarify-disallowances-under-obbba" },
    { label: "GAO: Lessons learned from the Employee Retention Credit", url: "https://files.gao.gov/reports/GAO-26-107456/index.html" },
  ],
  content: {
    introduction: "The Employee Retention Credit was a payroll tax credit for businesses that kept paying employees during the pandemic. Aggressive marketing led to a flood of claims, many ineligible, and the IRS has spent years reviewing them. The 2025 tax law then barred many late claims and extended the audit window. If your business claimed the ERC, or is still waiting on a claim, here's where things stand.",
    sections: [
      {
        heading: "Where ERC claims stand",
        body: [
          "The credit covered qualified wages paid in 2020 and the first three quarters of 2021 (through the fourth quarter for recovery startup businesses). The deadlines to file claims, usually on amended payroll returns (Form 941-X), have passed: April 15, 2024 for 2020 quarters and April 15, 2025 for 2021 quarters.",
          "The IRS paused processing in 2023 because of fraud concerns, then resumed in stages, disallowing claims it found ineligible. According to IRS officials cited by GAO, most claims had been closed by the end of 2025.",
        ],
      },
      {
        heading: "What the 2025 tax law changed",
        body: [
          "Late 2021 claims barred: the One Big Beautiful Bill Act prohibits the IRS from allowing or refunding ERC claims for the third and fourth quarters of 2021 that were filed after January 31, 2024. Claims already paid before July 4, 2025 aren't clawed back because of this rule alone, and claims filed on or before January 31, 2024 can still be processed.",
          "Longer audit window: the IRS has six years from the later of when the original payroll return was filed or when the ERC claim was made to assess ERC for the third and fourth quarters of 2021, instead of the usual period.",
          "Promoter penalties: new penalties and due-diligence requirements apply to the firms that prepared claims.",
        ],
      },
      {
        heading: "If you received a disallowance letter",
        body: [
          "Read it carefully: the IRS sends letters disallowing all or part of a claim, explaining the reason (for example, no qualifying suspension order or insufficient decline in gross receipts). Note the deadline for responding.",
          "If you believe the claim was valid and was filed on or before January 31, 2024, you can request a review by the IRS Independent Office of Appeals or, in some cases, file suit for a refund. Gather the evidence that supports eligibility: the specific government orders and how they affected your operations, or quarterly gross receipts comparisons.",
          "If the claim was disallowed because it was filed after January 31, 2024 for a late-2021 quarter, the law itself bars it; appeals on the merits won't change that.",
          "Our [IRS letter guide](/blogs/us-irs-letter-guide) explains notice deadlines generally.",
        ],
        tip: "Many claims were prepared by promoters who misread the rules on supply chain disruptions or full or partial suspension. Have an independent professional review your eligibility before you respond or decide to repay.",
      },
      {
        heading: "If you received the credit but aren't sure it was valid",
        body: [
          "The IRS ran two Voluntary Disclosure Programs in 2024 that let businesses repay improper credits at a discount; those programs have closed. A business that now believes it was ineligible can still discuss repayment with the IRS, and acting before an audit generally limits penalties and interest.",
          "For businesses facing an [audit](/blogs/us-irs-audit-small-business), the same evidence applies: government orders, how they affected operations, and gross receipts by quarter.",
        ],
      },
      {
        heading: "Income tax effects",
        body: [
          "The ERC isn't taxable income, but a business that received it must reduce its deduction for wages by the credit amount for the year the qualified wages were paid. That usually means amending the 2020 or 2021 income tax return. If a credit is later disallowed and repaid, the business can generally increase its wage deduction for that year.",
          "Pass-through owners see the effect on their K-1s, so amended business returns can mean amended personal returns too.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I still file an ERC claim?",
        answer: "No. The deadlines were April 15, 2024 for 2020 quarters and April 15, 2025 for 2021 quarters.",
      },
      {
        question: "What happened to ERC claims filed after January 31, 2024?",
        answer: "Under the 2025 tax law, claims for the third and fourth quarters of 2021 filed after January 31, 2024 can't be allowed or refunded unless they were paid before July 4, 2025.",
      },
      {
        question: "How long can the IRS audit my ERC claim?",
        answer: "For the third and fourth quarters of 2021, six years from the later of when the original return was filed or the claim was made. Other quarters follow the normal assessment period.",
      },
      {
        question: "Do I need to amend my income tax return for the ERC?",
        answer: "Usually yes. The wage deduction must be reduced by the credit for the year the qualified wages were paid.",
      },
    ],
  },
};
