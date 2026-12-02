import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form1099NecThresholdPost: BlogPost = {
  id: "11",
  slug: "us-1099-nec-threshold",
  title: "Form 1099-NEC in 2026: the New $2,000 Threshold and Filing Rules",
  excerpt: "For payments made in 2026, businesses only need to issue Form 1099-NEC or most 1099-MISC forms when they pay someone $2,000 or more, up from $600. Here is what changed, what didn't, and the February 1, 2027 deadline.",
  category: "Small Business",
  tags: ["1099-NEC", "1099-MISC", "1099-K", "Contractors", "Information Returns", "One Big Beautiful Bill"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-form-w9-backup-withholding",
    "us-business-tax-deadlines",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "1099-NEC Threshold 2026: $600 Rises to $2,000",
    metaDescription: "The 1099-NEC and 1099-MISC threshold rises from $600 to $2,000 for 2026 payments. Who gets a 1099, what stays at $600, and the Feb 1, 2027 deadline.",
    keywords: [
      "1099-nec threshold 2026",
      "form 1099-nec",
      "1099 filing requirements",
      "1099-misc threshold",
      "1099 deadline 2027",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For payments made in 2026, a 1099-NEC is required only when you pay a contractor $2,000 or more in the year, up from $600.",
    "Most 1099-MISC thresholds (rents, prizes, medical payments) also rose to $2,000; royalties stay at $10, and gross proceeds paid to attorneys stay at $600.",
    "From 2027 the $2,000 threshold is indexed for inflation. The Form 1099-K threshold is back at $20,000 and 200 transactions and is not indexed.",
    "2026 Forms 1099-NEC are due to contractors and the IRS by Monday, February 1, 2027, because January 31 falls on a Sunday.",
  ],
  sources: [
    { label: "Avalara: 1099 threshold changes explained", url: "https://www.avalara.com/us/en/blog/house-approves-new-1099-thresholds.html" },
    { label: "IRS: About Form 1099-NEC", url: "https://www.irs.gov/forms-pubs/about-form-1099-nec" },
    { label: "IRS: General Instructions for Certain Information Returns", url: "https://www.irs.gov/instructions/i1099gi" },
    { label: "IRS: Understanding your Form 1099-K", url: "https://www.irs.gov/businesses/understanding-your-form-1099-k" },
  ],
  content: {
    introduction: "For more than 70 years, businesses had to send a Form 1099 to any contractor they paid $600 or more. The One Big Beautiful Bill Act raised that threshold to $2,000 for payments made on or after January 1, 2026. That means fewer forms to file in January 2027, but it doesn't change what contractors owe, and several thresholds didn't move at all.",
    sections: [
      {
        heading: "What changed for 2026",
        body: [
          "Form 1099-NEC reports payments for services by people who are not your employees: freelancers, independent contractors, subcontractors and consultants. For payments made in 2026, you need to file one only if you paid that person $2,000 or more during the year. For 2025 and earlier years, the threshold was $600.",
          "The same $2,000 threshold now applies to most Form 1099-MISC payments: rents, prizes and awards that are not for services, payments to physicians and other medical or health care providers, and crop insurance proceeds.",
          "Starting with tax year 2027, the $2,000 threshold will be adjusted for inflation each year, so check the figure every January.",
        ],
      },
      {
        heading: "What did not change",
        body: [
          "Some thresholds stayed where they were. Royalties are still reportable on Form 1099-MISC at $10 or more. Gross proceeds paid to attorneys (for example, a settlement paid through a lawyer) are still reportable at $600 or more, as are cash payments for fish bought for resale. Direct sales of $5,000 or more of consumer products for resale still have to be reported.",
          "The Form 1099-K threshold for payment apps and online marketplaces is back at more than $20,000 and more than 200 transactions in a year. The 2025 law restored that test after earlier plans to lower it to $600, and unlike the 1099-NEC threshold, it is not indexed for inflation. Sellers can read more in our [Form 1099-K guide](/blogs/us-1099-k-online-sellers).",
          "Payments you make by credit card, debit card or a payment app such as PayPal are reported by the payment processor on Form 1099-K. You don't issue a 1099-NEC for them, which avoids double reporting.",
        ],
      },
      {
        heading: "Who should receive a 1099-NEC",
        body: [
          "Send a 1099-NEC when all of these are true: you paid the person or business for services (not goods) in the course of your trade or business; they are not your employee; and you paid them $2,000 or more in 2026 by cash, check or bank transfer.",
          "Payments to individuals, sole proprietors, partnerships and most LLCs are reportable. Payments to C and S corporations are generally not, but there are exceptions: payments for legal services are reportable even when the law firm is a corporation. Personal payments, such as hiring a contractor to fix your own home, are not reportable.",
          "Collect a Form W-9 before you make the first payment so you have the contractor's legal name, taxpayer identification number and tax classification. See [Form W-9 and backup withholding](/blogs/us-form-w9-backup-withholding).",
        ],
        tip: "Track totals by payee through the year in your bookkeeping. A contractor who receives three $800 payments crosses the $2,000 line even though no single payment does.",
      },
      {
        heading: "Deadlines for 2026 forms",
        body: [
          "Form 1099-NEC must be sent to the contractor and filed with the IRS by January 31. Because January 31, 2027 is a Sunday, the deadline for 2026 forms is Monday, February 1, 2027. There is no automatic extension for filing 1099-NEC with the IRS.",
          "Form 1099-MISC must reach recipients by the same February 1, 2027 date in most cases. The IRS copy is due March 1, 2027 on paper (February 28 is a Sunday) or March 31, 2027 if you file electronically.",
          "If you file 10 or more information returns of any type in total, including W-2s, you must file them electronically, either through the IRS Information Returns Intake System (IRIS) or approved software. Late or incorrect forms carry per-form penalties that rise the longer you wait. See all of the year's dates in our [2027 business tax deadlines calendar](/blogs/us-business-tax-deadlines).",
        ],
      },
      {
        heading: "If you are the contractor",
        body: [
          "Getting fewer 1099s does not reduce your tax. All of your self-employment income is taxable whether or not a client sends a form, and you owe self-employment tax once your net earnings reach $400. The IRS can still see many payments through 1099-K reporting and bank records.",
          "Keep your own income log, reconcile it to your bank deposits and report the full total on Schedule C. If you expect to owe $1,000 or more for the year, make quarterly estimated payments to avoid an underpayment penalty.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the 1099-NEC threshold for 2026?",
        answer: "$2,000. For payments made in 2026, you must file Form 1099-NEC for a non-employee you paid $2,000 or more for services. The threshold was $600 for 2025 and earlier years, and it is indexed for inflation from 2027.",
      },
      {
        question: "When are 2026 Forms 1099-NEC due?",
        answer: "By Monday, February 1, 2027, both to the recipient and to the IRS, because January 31, 2027 falls on a Sunday.",
      },
      {
        question: "Can I still send a 1099-NEC for less than $2,000?",
        answer: "Yes. Filing below the threshold is optional, not prohibited. Some businesses keep issuing forms to every contractor for simpler record-keeping.",
      },
      {
        question: "Do I need to report income under $2,000 if I don't get a 1099?",
        answer: "Yes. The threshold only decides whether the payer must file a form. You must report all of your income on your return.",
      },
    ],
  },
};
