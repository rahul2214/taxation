import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const quarterlyEstimatedTaxesPost: BlogPost = {
  id: "36",
  slug: "us-quarterly-estimated-taxes",
  title: "Quarterly Estimated Taxes: How Much to Pay and the 2027 Due Dates",
  excerpt: "Who has to pay estimated tax, the 2027 due dates, the safe-harbor rules that avoid the underpayment penalty, how to work out each payment and the ways to pay.",
  category: "Small Business",
  tags: ["Estimated Taxes", "Form 1040-ES", "Underpayment Penalty", "Self-Employed", "Safe Harbor", "Quarterly Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-self-employment-tax",
    "us-irs-payment-plan",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Quarterly Estimated Taxes 2027: Due Dates & How Much",
    metaDescription: "2027 estimated tax due dates, who must pay, the 90%, 100% and 110% safe harbors that avoid the underpayment penalty, and how to pay.",
    keywords: [
      "quarterly estimated taxes",
      "estimated tax payments 2027",
      "form 1040-es",
      "underpayment penalty",
      "estimated tax safe harbor",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Pay estimated tax if you expect to owe $1,000 or more for the year after withholding and refundable credits.",
    "2027 due dates: April 15, June 15 and September 15, 2027, and mid-January 2028. The last 2026 payment is due January 15, 2027.",
    "Avoid the penalty by paying 90% of this year's tax or 100% of last year's (110% if last year's AGI was over $150,000).",
    "Pay online through IRS Direct Pay, your IRS account or EFTPS, and keep a record of each payment.",
  ],
  sources: [
    { label: "IRS: Estimated taxes", url: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes" },
    { label: "IRS: Form 1040-ES", url: "https://www.irs.gov/forms-pubs/about-form-1040-es" },
    { label: "IRS: Underpayment of estimated tax by individuals penalty", url: "https://www.irs.gov/payments/underpayment-of-estimated-tax-by-individuals-penalty" },
  ],
  content: {
    introduction: "The US tax system is pay-as-you-go. Employees pay through withholding; anyone with income that isn't withheld, such as freelance profit, rent, investment gains, alimony from older agreements or large IRA withdrawals, generally pays through quarterly estimated taxes instead. Pay too little or too late and the IRS charges an underpayment penalty, even if you pay everything by April.",
    sections: [
      {
        heading: "Who has to pay",
        body: [
          "You generally must make estimated payments if you expect to owe at least $1,000 in federal tax for the year after subtracting withholding and refundable credits. That commonly includes freelancers, gig workers, small business owners, landlords, investors with large gains and retirees whose pensions or IRA withdrawals don't have enough withheld.",
          "Corporations have their own rule: a C corporation that expects to owe $500 or more pays estimated tax quarterly, with the fourth payment due in December for calendar-year companies. See our [business tax deadlines](/blogs/us-business-tax-deadlines).",
        ],
      },
      {
        heading: "2027 due dates",
        body: [
          "For income earned in 2027: first payment April 15, 2027; second June 15, 2027; third September 15, 2027; fourth in mid-January 2028 (January 15, 2028 falls on a Saturday, so check the IRS calendar for the exact date).",
          "The fourth payment for 2026 is due Friday, January 15, 2027. If you file your 2026 return and pay the full balance by February 1, 2027, you can skip that January payment.",
          "The periods aren't equal quarters: the second payment covers only April and May, and the third June through August.",
        ],
      },
      {
        heading: "The safe harbors that avoid the penalty",
        body: [
          "You generally won't owe an underpayment penalty if your withholding plus timely estimated payments cover the smaller of 90% of your 2027 tax, or 100% of your 2026 tax. If your 2026 adjusted gross income was more than $150,000 ($75,000 if married filing separately), the prior-year figure is 110%.",
          "The prior-year safe harbor is the simplest: take last year's total tax, apply 100% or 110%, and divide by four. You'll owe any extra when you file, but no penalty, even in a year when your income jumps.",
          "If your income is uneven, for example most of it arrives late in the year, the annualized income method on Form 2210 can reduce or remove a penalty by matching payments to when you actually earned the money. This is common for commission earners such as [real estate agents](/blogs/us-real-estate-agent-taxes).",
        ],
        tip: "Withholding is treated as paid evenly through the year, whenever it actually happened. If you're behind on estimates in the autumn and also have a job, raising your withholding for the last few paychecks can cover the shortfall for earlier quarters.",
      },
      {
        heading: "How to work out each payment",
        body: [
          "Use the worksheet in Form 1040-ES: estimate your 2027 income and deductions, calculate income tax, add self-employment tax (see [self-employment tax explained](/blogs/us-self-employment-tax)) and any other taxes, subtract credits and expected withholding, then divide by four.",
          "A practical rule for freelancers is to put 25% to 30% of every payment received into a separate tax account, and pay each quarter from it. Review the amount after a big contract or a slow quarter.",
          "Don't forget your state. Most states with an income tax also require estimated payments, usually on similar dates.",
        ],
      },
      {
        heading: "How to pay",
        body: [
          "The easiest ways are IRS Direct Pay (free, from a bank account), your IRS online account, which shows payments already made, and EFTPS, which allows scheduling payments in advance. You can also pay by debit or credit card through an approved processor for a fee, or mail a check with a 1040-ES voucher.",
          "Record the date and amount of every payment. Missing or misreported estimated payments are one of the most common reasons for an IRS balance-due notice; see [how to read an IRS letter](/blogs/us-irs-letter-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "When are 2027 estimated tax payments due?",
        answer: "April 15, June 15 and September 15, 2027, and mid-January 2028 for the fourth payment. The fourth 2026 payment is due January 15, 2027.",
      },
      {
        question: "How do I avoid the estimated tax penalty?",
        answer: "Pay at least 90% of this year's tax or 100% of last year's tax (110% if last year's AGI was over $150,000) through withholding and on-time quarterly payments.",
      },
      {
        question: "What happens if I miss an estimated tax payment?",
        answer: "The IRS charges an underpayment penalty, calculated like interest, on the amount that was late for the time it was late. Make the missed payment as soon as possible to limit it.",
      },
      {
        question: "Do I need to pay estimated taxes in my first year of freelancing?",
        answer: "If you had no tax liability last year (and were a US citizen or resident for the full year), you won't owe an underpayment penalty this year. You'll still owe the tax when you file, so setting money aside is wise.",
      },
    ],
  },
};
