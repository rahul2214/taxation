import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const unfiledTaxReturnsPost: BlogPost = {
  id: "86",
  slug: "us-unfiled-tax-returns",
  title: "Unfiled Tax Returns: How to Catch Up on Back Taxes Safely",
  excerpt: "Missed a year or several? Catching up is usually less painful than people fear, and waiting only makes it worse. How many years to file, getting your old records from the IRS, what happens if the IRS files for you, refunds you can still claim, and paying what you owe.",
  category: "IRS Updates",
  tags: ["Unfiled Returns", "Back Taxes", "Late Filing", "IRS Transcripts", "Substitute for Return", "Tax Debt"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-penalty-abatement",
    "us-irs-payment-plan",
    "us-irs-letter-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Unfiled Tax Returns: How to Catch Up on Back Taxes",
    metaDescription: "Catching up on unfiled tax returns: which years to file, getting IRS transcripts, substitute returns, refunds you can still claim and paying back taxes.",
    keywords: [
      "unfiled tax returns",
      "how to file back taxes",
      "haven't filed taxes in years",
      "substitute for return irs",
      "catch up on unfiled taxes",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The IRS generally expects the last six years of returns to be filed to be considered back in compliance.",
    "There's no time limit for the IRS to assess tax for a year with no return, but refunds are lost if not claimed within three years of the original due date.",
    "Your IRS wage and income transcripts show the W-2s and 1099s the IRS has, which is the starting point for rebuilding old returns.",
    "If the IRS has prepared a substitute return for you, filing your own usually lowers the bill, because substitute returns ignore most deductions and credits.",
  ],
  sources: [
    { label: "IRS: Filing past due tax returns", url: "https://www.irs.gov/businesses/small-businesses-self-employed/filing-past-due-tax-returns" },
    { label: "IRS: Get your tax records and transcripts", url: "https://www.irs.gov/individuals/get-transcript" },
    { label: "IRS: Failure to file penalty", url: "https://www.irs.gov/payments/failure-to-file-penalty" },
  ],
  content: {
    introduction: "People fall behind on tax returns for all kinds of reasons: illness, a death in the family, a business that struggled, or one missed year that turned into several because facing it felt worse each time. The IRS deals with this every day. Coming forward on your own, before the IRS takes action, keeps the most options open and usually costs less. Here's how to catch up methodically.",
    sections: [
      {
        heading: "Why it's worth acting now",
        body: [
          "Penalties grow: the failure-to-file penalty is 5% of the unpaid tax for each month or part of a month the return is late, up to 25%, and a minimum penalty applies to returns more than 60 days late. The failure-to-pay penalty and interest run on top of it. If you owe nothing, there's no failure-to-file penalty, but you may have refunds expiring.",
          "Refunds expire: you generally must claim a refund within three years of the return's original due date. After that, the money is gone, even if you had tax withheld or qualified for refundable credits.",
          "No deadline for the IRS: for a year with no return, the normal three-year limit on assessing tax never starts. The IRS can come back to it at any time.",
          "Social Security: self-employed people who don't file don't get credit for their earnings toward Social Security benefits.",
        ],
      },
      {
        heading: "How many years to file",
        body: [
          "IRS policy is generally to require the last six years of delinquent returns to consider someone in good standing, though it can ask for more in some cases. If you've missed more than six years, filing the most recent six is the usual starting point, but get advice first.",
          "File every year in which you were required to file, even if you think you're owed money or owe little. Unfiled years block payment plans and other collection relief.",
        ],
      },
      {
        heading: "Rebuild your records",
        body: [
          "Wage and income transcripts: your IRS online account shows the information returns the IRS received for each year (W-2s, 1099s, 1098 mortgage interest, 1099-K and more) for up to 10 years. This is the minimum income the IRS expects to see.",
          "Account transcripts: show whether the IRS has filed a substitute return, assessed penalties, or applied payments for each year.",
          "Your own records: bank statements, payment app histories, invoices and receipts for business income and expenses not on the transcripts. Self-employed people need to reconstruct expenses as accurately as possible; estimates with reasonable support are better than nothing, but keep them honest.",
        ],
        tip: "Prior-year tax software or a preparer will be needed for old years, because current-year software only prepares the latest return. Each year must be filed on that year's forms with that year's rules.",
      },
      {
        heading: "If the IRS has filed a substitute return",
        body: [
          "When someone doesn't file but the IRS has income records, it may prepare a substitute for return (SFR) using the income it knows about, with the standard deduction and single or married filing separately status, and no business expenses or most credits. It then assesses the resulting tax.",
          "You can still file your own original return for that year. If it's accurate, the IRS generally adjusts the assessment to your figures, often substantially reducing the balance.",
        ],
      },
      {
        heading: "Paying what you owe",
        body: [
          "File even if you can't pay. Then look at options: a short-term or long-term [payment plan](/blogs/us-irs-payment-plan), currently-not-collectible status if you can't afford any payment, or an [offer in compromise](/blogs/us-offer-in-compromise) if you can never pay in full.",
          "Ask about [penalty abatement](/blogs/us-irs-penalty-abatement). Taxpayers with a clean history may get automatic relief or first-time abatement for one year, and reasonable cause can cover years affected by illness or other serious circumstances.",
        ],
      },
      {
        heading: "Concerns about criminal exposure",
        body: [
          "The IRS rarely pursues criminal charges against people who come forward voluntarily and file accurate returns before being contacted, especially when the failure wasn't intended to evade tax. Cases involving large unreported income, false documents or concealment are different; in those situations, speak to a tax attorney before filing anything.",
          "If you've already received IRS letters about unfiled years, respond by the deadline on the notice. Our [IRS letter guide](/blogs/us-irs-letter-guide) explains how to read them.",
        ],
      },
    ],
    faq: [
      {
        question: "How many years of back taxes do I need to file?",
        answer: "The IRS generally requires the last six years of delinquent returns to consider you back in compliance, though it can ask for more in some situations.",
      },
      {
        question: "Can I still get a refund for an old unfiled year?",
        answer: "Generally only if you file within three years of the return's original due date. After that, the refund is forfeited.",
      },
      {
        question: "What is a substitute for return?",
        answer: "A return the IRS prepares from the income information it has when you don't file. It usually overstates tax because it leaves out most deductions and credits. You can replace it by filing your own return.",
      },
      {
        question: "Should I file if I can't pay?",
        answer: "Yes. Filing stops the failure-to-file penalty from growing, and you can then set up a payment plan or other arrangement for the balance.",
      },
    ],
  },
};
