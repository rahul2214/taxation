import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const taxDocumentsChecklistPost: BlogPost = {
  id: "10",
  slug: "us-tax-documents-checklist",
  title: "Tax Documents Checklist: What You Need to File Your 2026 Return",
  excerpt: "A complete checklist of the forms, statements and records you need for your 2026 federal return: identity, income, deductions, credits, the new 2026 deductions and extra items for freelancers and landlords.",
  category: "IRS Updates",
  tags: ["Tax Documents", "Tax Checklist", "W-2", "1099", "2026 Tax Return", "Filing Season 2027"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-individual-tax-return-guide",
    "us-no-tax-on-tips-overtime-senior-deduction",
    "us-1099-nec-threshold",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Tax Documents Checklist for 2026 Returns (Filed in 2027)",
    metaDescription: "What documents do you need to file taxes? A full 2026 checklist: W-2s, 1099s, 1098s, and records for the new tips, overtime and car loan deductions.",
    keywords: [
      "tax documents checklist",
      "what documents do i need to file taxes",
      "tax prep checklist",
      "tax forms list",
      "documents needed for tax return 2026",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Most income forms (W-2, 1099-NEC) must reach you by February 1, 2027. Brokerage statements often arrive later and may be corrected.",
    "For 2026, look for codes TP (tips) and TT (overtime) in Box 12 of your W-2 if you plan to claim the new deductions.",
    "A missing 1099 doesn't make income tax-free. From 2026, businesses only issue a 1099-NEC at $2,000 or more, so keep your own income records.",
    "Keep last year's return handy: most e-filing software asks for last year's AGI to verify your identity.",
  ],
  sources: [
    { label: "IRS: Gather your documents", url: "https://www.irs.gov/individuals/gather-your-documents" },
    { label: "IRS: One, Big, Beautiful Bill provisions for individuals and workers", url: "https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers" },
    { label: "IRS: General Instructions for Forms W-2 and W-3 (2026)", url: "https://www.irs.gov/instructions/iw2w3" },
  ],
  content: {
    introduction: "Most filing delays, amended returns and IRS mismatch letters start with a missing document. Use this checklist from January onward: tick off each form as it arrives and file only once you have everything. If you would like us to prepare your return, this is also the list of what to upload.",
    sections: [
      {
        heading: "Identity and last year's return",
        body: [
          "Full names, dates of birth and Social Security numbers (or ITINs) for you, your spouse and every dependent. Several credits and the new 2026 deductions require a Social Security number valid for work, so check that the cards match the names you use.",
          "Your 2025 tax return, which you need for last year's adjusted gross income (used to verify your identity when you e-file) and for carryovers such as capital losses. Any Identity Protection PIN (IP PIN) the IRS has issued, since it changes every year. Bank routing and account numbers for direct deposit or payment.",
        ],
      },
      {
        heading: "Income from work",
        body: [
          "Form W-2 from every employer you worked for in 2026. The 2026 W-2 has new entries: Box 12 code TP for cash tips reported to your employer, code TT for qualified overtime compensation, and Box 14b for your tipped occupation code. You need these to claim the [tips and overtime deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
          "Form 1099-NEC from each client that paid you $2,000 or more for services; the threshold rose from $600 for payments made in 2026. Form 1099-K from payment apps and marketplaces if they paid you more than $20,000 across more than 200 transactions. Smaller amounts are still income, so also bring your own records of what you earned. See [the 1099-NEC threshold change](/blogs/us-1099-nec-threshold).",
          "Form 1099-G for unemployment benefits or a state tax refund. Schedule K-1 from any partnership, S corporation, estate or trust you have an interest in; these often arrive in March or later.",
        ],
      },
      {
        heading: "Investment and retirement income",
        body: [
          "Form 1099-INT for interest and 1099-DIV for dividends. Form 1099-B, or a consolidated brokerage statement, for sales of stocks, funds and bonds, with cost basis. Form 1099-DA from crypto brokers for digital-asset sales, plus your own records of cost basis and of any trades on platforms that don't report.",
          "Form 1099-R for pension, annuity, IRA and 401(k) distributions, including rollovers. Form SSA-1099 for Social Security benefits. Form 5498 shows IRA contributions; it often arrives after the deadline, so note your own contribution totals.",
        ],
        tip: "Consolidated brokerage 1099s are frequently corrected in February and March. If you file before a correction arrives, you may need to amend.",
      },
      {
        heading: "Deductions and the new 2026 deductions",
        body: [
          "If you might itemize: Form 1098 for mortgage interest, property tax bills, state income tax or sales tax records, receipts and written acknowledgments for charitable gifts (a bank record or receipt for every cash gift, and a written acknowledgment from the charity for any single gift of $250 or more), and records of medical expenses.",
          "Adjustments anyone can take: Form 1098-E for student loan interest, records of traditional IRA contributions, Forms 5498-SA and 1099-SA for a health savings account, and educator expense receipts.",
          "For the new Schedule 1-A deductions: your W-2 codes TP and TT, any tip log you keep, the dates of birth for anyone 65 or older, and for a new car bought with a loan, the lender's statement of interest paid and the vehicle's VIN.",
        ],
      },
      {
        heading: "Credits",
        body: [
          "For the child and dependent care credit: each care provider's name, address and taxpayer identification number, and the amounts you paid. For education credits: Form 1098-T from each college, plus receipts for required books and fees.",
          "For Marketplace health insurance: Form 1095-A, which you need to reconcile the premium tax credit. For energy or vehicle credits: purchase and installation documents. Records showing which children lived with you and for how long are useful for the child tax credit and the [earned income tax credit](/blogs/us-earned-income-tax-credit), especially if you share custody.",
        ],
      },
      {
        heading: "Freelancers, business owners and landlords",
        body: [
          "If you are self-employed: all income records (1099s plus invoices and bank deposits for payments under $2,000), a profit and loss statement or your bookkeeping export, receipts for business expenses, a mileage log, home office measurements and costs, and records of quarterly estimated tax payments with dates.",
          "If you rent out property: rents received, Form 1098 for the mortgage, property tax and insurance, repairs, management fees, and the purchase and improvement records needed for depreciation.",
        ],
        tip: "Write down the date and amount of each 2026 estimated tax payment, including the one due January 15, 2027. Missing a payment on the return is one of the most common causes of an IRS balance-due notice.",
      },
    ],
    faq: [
      {
        question: "When should I have all my tax documents?",
        answer: "Employers must send W-2s and businesses must send 1099-NECs by February 1, 2027. Most other 1099s arrive by mid-February, while brokerage corrections and K-1s can come in March or later.",
      },
      {
        question: "What if I didn't get a 1099 for freelance work?",
        answer: "You must still report the income. From 2026, clients only have to send a 1099-NEC if they paid you $2,000 or more, so use your invoices and bank records to report the full amount.",
      },
      {
        question: "Do I need my previous year's tax return?",
        answer: "Yes. E-filing software usually asks for last year's adjusted gross income to verify your identity, and last year's return shows carryovers such as unused capital losses.",
      },
    ],
  },
};
