import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const noTaxOnTipsOvertimeSeniorPost: BlogPost = {
  id: "9",
  slug: "us-no-tax-on-tips-overtime-senior-deduction",
  title: "No Tax on Tips, Overtime and the New Senior Deduction: Who Qualifies for 2026",
  excerpt: "The One Big Beautiful Bill Act created four new deductions for 2025 through 2028: tips, overtime, seniors and new-car loan interest. Here is who qualifies for 2026, the caps, the income limits and how to claim them on Schedule 1-A.",
  category: "Tax Deductions",
  tags: ["No Tax on Tips", "No Tax on Overtime", "Senior Deduction", "Car Loan Interest", "Schedule 1-A", "One Big Beautiful Bill"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "9 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-individual-tax-return-guide",
    "us-tax-documents-checklist",
    "irs-2026-tax-brackets-standard-deduction-updates",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "No Tax on Tips & Overtime, $6,000 Senior Deduction (2026)",
    metaDescription: "Who qualifies for the 2026 tips deduction (up to $25,000), overtime deduction ($12,500/$25,000), $6,000 senior deduction and car loan interest deduction.",
    keywords: [
      "no tax on tips",
      "no tax on overtime",
      "senior deduction $6,000",
      "schedule 1-a",
      "car loan interest deduction",
      "qualified overtime compensation",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Qualified tips: deduct up to $25,000 a year. Qualified overtime: deduct the premium part, up to $12,500 ($25,000 on a joint return).",
    "People aged 65 or older get an extra $6,000 deduction each ($12,000 for a couple who both qualify), on top of the regular standard deduction.",
    "Interest on a loan for a new, US-assembled personal vehicle is deductible up to $10,000 a year.",
    "All four phase out at higher incomes, run for tax years 2025 to 2028, and are claimed on Schedule 1-A whether or not you itemize.",
  ],
  sources: [
    { label: "IRS: One, Big, Beautiful Bill provisions for individuals and workers", url: "https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers" },
    { label: "IRS: Tax deductions for working Americans and seniors (FS-2025-03)", url: "https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors" },
    { label: "IRS Tax Tip 2026-79: Car loan interest deduction", url: "https://www.irs.gov/node/166896" },
    { label: "IRS: General Instructions for Forms W-2 and W-3 (2026)", url: "https://www.irs.gov/instructions/iw2w3" },
  ],
  content: {
    introduction: "The One Big Beautiful Bill Act, signed on July 4, 2025, created four new federal deductions: for tips, for overtime pay, for people aged 65 and over, and for interest on loans for new cars. They apply for tax years 2025 through 2028. None of them requires you to itemize, but each has its own eligibility rules and income limits, and for 2026 the paperwork changes too: employers now report tips and overtime on a redesigned Form W-2.",
    sections: [
      {
        heading: "How the four deductions work",
        body: [
          "All four are claimed on a new form, Schedule 1-A, and reduce your taxable income whether you take the standard deduction or itemize. They are deductions, not credits, so their value depends on your tax bracket: a $5,000 deduction saves $600 in the 12% bracket and $1,100 in the 22% bracket.",
          "They are federal income tax deductions only. Tips and overtime are still subject to Social Security and Medicare taxes, and your state may or may not follow the federal rules. Check your state's position before assuming the same saving there; our [state income tax guide](/blogs/us-state-income-tax-guide) explains how states differ.",
        ],
      },
      {
        heading: "No tax on tips: up to $25,000",
        body: [
          "You can deduct up to $25,000 a year of qualified tips. Qualified tips are voluntary cash or charged tips received from customers, including tips received through tip sharing. They must be earned in an occupation that the IRS lists as customarily and regularly receiving tips on or before December 31, 2024. Mandatory service charges added to a bill are not tips.",
          "The deduction is reduced once your modified adjusted gross income passes $150,000, or $300,000 on a joint return. You need a Social Security number valid for work, and if you are married you must file jointly. Self-employed workers can claim it too, but the deduction can't exceed the net income of the business in which the tips were earned.",
          "For 2026, employers report the total cash tips reported to them in Box 12 of Form W-2 with code TP, and the employee's Treasury Tipped Occupation Code in the new Box 14b. Self-employed people and others whose tips are reported on a 1099 or a separate statement use those amounts instead.",
        ],
        tip: "Keep your own daily tip log, especially for cash tips. If your W-2 doesn't show code TP or shows a lower figure than you received, your log and your reports to your employer are the evidence for what you claim.",
      },
      {
        heading: "No tax on overtime: up to $12,500 or $25,000",
        body: [
          "The overtime deduction covers only the premium part of qualified overtime: the extra half in time-and-a-half pay required by the Fair Labor Standards Act. If your regular rate is $30 an hour and you are paid $45 for an overtime hour, the deductible part is $15.",
          "The maximum deduction is $12,500 a year, or $25,000 on a joint return, and it is reduced once modified adjusted gross income passes $150,000, or $300,000 for joint filers. Overtime paid only because of a union contract or company policy, beyond what federal law requires, does not count toward this deduction.",
          "For 2026 employers report qualified overtime compensation in Box 12 of Form W-2 with code TT. For 2025, employers weren't required to report it separately, which made the first year harder to claim; 2026 should be much simpler.",
        ],
      },
      {
        heading: "The senior deduction: $6,000 per person aged 65 or older",
        body: [
          "If you are 65 or older by the end of the year, you can deduct an extra $6,000. A married couple where both spouses qualify gets $12,000. This comes on top of the existing additional standard deduction for age and the 2026 standard deduction itself, and you can take it even if you itemize.",
          "The deduction phases out for taxpayers with modified adjusted gross income over $75,000, or $150,000 for joint filers. As with the tips and overtime deductions, you need a valid Social Security number, and married couples must file jointly.",
        ],
        tip: "Retirees near the $75,000 or $150,000 line can sometimes protect the deduction by managing taxable IRA withdrawals or by giving to charity directly from an IRA after age 70½. Plan this before December 31, not at filing time. See also [how Social Security is taxed](/blogs/us-social-security-taxable).",
      },
      {
        heading: "Car loan interest: up to $10,000",
        body: [
          "Interest on a loan used to buy a new car, minivan, SUV, pickup truck or motorcycle for personal use is deductible up to $10,000 a year. The vehicle must be new (used vehicles and leases do not qualify), have a gross vehicle weight rating under 14,000 pounds and have had its final assembly in the United States. The loan must have been taken out after December 31, 2024.",
          "The deduction phases out for modified adjusted gross income over $100,000, or $200,000 for joint filers. You can check where a vehicle was assembled on the window sticker or by entering its VIN in the NHTSA VIN decoder. You'll need the VIN on your return, and lenders report the interest you paid.",
        ],
      },
      {
        heading: "How to claim on your 2026 return",
        body: [
          "Complete Schedule 1-A and carry the total to Form 1040. Gather the evidence first: your W-2 with codes TP and TT, any 1099s or statements showing tips, your date of birth (and your spouse's) for the senior deduction, and the lender's interest statement and VIN for a car loan. Our [tax documents checklist](/blogs/us-tax-documents-checklist) includes all of these.",
          "Because the rules are new and the IRS is still issuing guidance and FAQs, check the latest version of the Schedule 1-A instructions before you file. If any of these deductions is a large part of your return, it is worth having it reviewed.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I have to itemize to claim the tips or overtime deduction?",
        answer: "No. The tips, overtime, senior and car loan interest deductions are claimed on Schedule 1-A and are available whether you take the standard deduction or itemize.",
      },
      {
        question: "Are tips and overtime now completely tax-free?",
        answer: "No. The deductions remove qualifying amounts from federal income tax only, up to the caps and subject to income limits. Social Security and Medicare taxes still apply, and state income tax depends on your state.",
      },
      {
        question: "How long do these deductions last?",
        answer: "The tips, overtime, senior and car loan interest deductions apply for tax years 2025 through 2028 under current law.",
      },
      {
        question: "Can a married couple filing separately claim these deductions?",
        answer: "Married taxpayers generally must file jointly to claim the tips, overtime and senior deductions, and each person claiming needs a valid Social Security number.",
      },
    ],
  },
};
