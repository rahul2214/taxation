import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const cp14NoticeBalanceDuePost: BlogPost = {
  id: "69",
  slug: "us-cp14-notice-balance-due",
  title: "CP14 Notice: You Owe a Balance, and Your Options If You Cannot Pay",
  excerpt: "A CP14 is the IRS's first bill for unpaid tax. What it means, how penalties and interest add up, how to check the amount, and your options if you can't pay in full: short-term extensions, payment plans and penalty relief.",
  category: "IRS Updates",
  tags: ["CP14", "IRS Notice", "Balance Due", "Payment Plan", "Penalty Abatement", "IRS Collections"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-payment-plan",
    "us-cp501-cp503-cp504",
    "us-irs-letter-guide",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "CP14 Notice: What It Means and Options If You Can't Pay",
    metaDescription: "Got a CP14 notice? What the balance includes, how to check it, how penalties and interest grow, and your options if you can't pay the full amount.",
    keywords: [
      "cp14 notice",
      "irs cp14",
      "irs balance due notice",
      "cant pay irs balance",
      "cp14 penalty abatement",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A CP14 is the first notice the IRS sends when a tax balance is unpaid. It isn't a levy or a lien, but ignoring it leads to escalating notices.",
    "Check the balance against your return and payments before paying. Errors happen, especially with misapplied payments.",
    "Interest and the failure-to-pay penalty keep growing until the balance is paid. Paying what you can now reduces both.",
    "If you can't pay in full, a short-term extension or a payment plan is usually available online, and first-time penalty relief may remove some penalties.",
  ],
  sources: [
    { label: "IRS: Understanding your CP14 notice", url: "https://www.irs.gov/individuals/understanding-your-cp14-notice" },
    { label: "IRS: Payment plans and installment agreements", url: "https://www.irs.gov/payments/payment-plans-installment-agreements" },
    { label: "IRS: Failure to pay penalty", url: "https://www.irs.gov/payments/failure-to-pay-penalty" },
    { label: "IRS: Penalty relief", url: "https://www.irs.gov/payments/penalty-relief" },
  ],
  content: {
    introduction: "A CP14 notice tells you the IRS believes you owe tax that hasn't been paid, usually after you filed a return without paying the full balance. It's the start of the IRS collection process, not the end, and at this stage you have the most options and the least cost. Here's what to check, what the numbers mean and what to do if you can't pay everything at once.",
    sections: [
      {
        heading: "What a CP14 means",
        body: [
          "The notice shows the tax year, the tax owed, any penalties and interest added so far, and a due date. It's generated when a balance remains after your return is processed: you filed and didn't pay, paid less than you owed, or the IRS adjusted your return (for example, a math error) and the change created a balance.",
          "A CP14 is not a notice of levy, and the IRS isn't seizing anything at this stage. If the balance isn't paid or arranged, the IRS sends further reminders and eventually a notice of intent to levy. Our guide to [CP501, CP503 and CP504](/blogs/us-cp501-cp503-cp504) explains that sequence.",
          "Scammers imitate IRS notices. A real CP14 arrives by mail and can be matched to your account in your IRS online account. The IRS doesn't demand payment by gift card or wire, or threaten immediate arrest.",
        ],
      },
      {
        heading: "Check the balance first",
        body: [
          "Compare the notice with your return and your payment records. Common causes of incorrect balances: an estimated payment applied to the wrong year, a payment made under a spouse's SSN on a joint account, or a payment made after the notice was printed.",
          "Your IRS online account shows your balance, payments received and penalties by year. If you think the notice is wrong, call the number on it or reply in writing with copies of proof of payment. If the balance resulted from an IRS change to your return that you disagree with, the notice explains how to dispute it.",
        ],
      },
      {
        heading: "How the balance grows",
        body: [
          "Failure-to-pay penalty: 0.5% of the unpaid tax for each month or part of a month it remains unpaid, up to 25%. It drops to 0.25% a month while you're on an IRS payment plan (if you filed on time), and rises to 1% a month if the balance is still unpaid 10 days after a notice of intent to levy.",
          "Interest: charged on unpaid tax and on penalties, compounded daily, at a rate the IRS resets each quarter (7% a year for individuals in the fourth quarter of 2026).",
          "If you also filed late, a failure-to-file penalty may already be included. Paying something now, even if not the full amount, reduces both the penalty and the interest going forward.",
        ],
      },
      {
        heading: "If you can pay in full",
        body: [
          "Pay by the date on the notice to stop additional interest and penalties. You can pay through Direct Pay from a bank account, through your online account, by debit or credit card (card processors charge a fee), or by check with the notice's payment stub.",
        ],
      },
      {
        heading: "If you can't pay in full",
        body: [
          "Short-term payment plan: if you can pay within 180 days, you can request more time online. There's no setup fee, though penalties and interest continue.",
          "Long-term payment plan (installment agreement): individuals who owe up to $50,000 in combined tax, penalties and interest, and have filed all required returns, can generally set one up online without providing financial statements. Larger balances are possible with more paperwork. Setup fees are lower for online applications and direct-debit plans. Our [IRS payment plan guide](/blogs/us-irs-payment-plan) covers the options.",
          "Currently not collectible: if paying anything would leave you unable to meet basic living expenses, the IRS can pause collection after reviewing your finances. Interest continues, and the IRS may file a lien.",
          "Offer in compromise: settling for less than the full amount is possible when you genuinely can't pay it over time. The IRS's pre-qualifier tool shows whether it's worth applying.",
        ],
        tip: "Don't ignore the notice because you can't pay. A payment plan set up now costs far less, and keeps far more options open, than dealing with a levy notice later.",
      },
      {
        heading: "Penalty relief",
        body: [
          "Automatic relief: since summer 2026, the IRS's Automatic Exemption from Penalty means taxpayers who filed and paid on time for the three prior years generally aren't charged failure-to-file or failure-to-pay penalties on 2025 and later returns. For earlier years, first-time abatement can remove those penalties on request. Interest on removed penalties goes too, but interest on the tax remains. See our [penalty abatement guide](/blogs/us-irs-penalty-abatement).",
          "Reasonable cause: serious illness, disaster or other circumstances beyond your control can justify removal of penalties.",
          "Request relief by phone or in writing after you've paid or arranged to pay the tax. See our [IRS letter guide](/blogs/us-irs-letter-guide) for how to respond to notices.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a CP14 notice?",
        answer: "The first IRS notice that you have an unpaid tax balance, showing the tax, penalties and interest owed and a payment due date.",
      },
      {
        question: "What happens if I ignore a CP14?",
        answer: "Penalties and interest keep growing and the IRS sends further notices, eventually a notice of intent to levy, which can lead to seizure of wages or bank accounts and a higher penalty rate.",
      },
      {
        question: "Can I set up a payment plan after a CP14?",
        answer: "Yes. Individuals who owe up to $50,000 and have filed all returns can usually set up a payment plan online. Plans of up to 180 days have no setup fee.",
      },
      {
        question: "Can CP14 penalties be removed?",
        answer: "Often. Taxpayers with a clean three-year history may get automatic relief under the IRS's Automatic Exemption from Penalty (or first-time abatement on request for earlier years), and reasonable cause relief is also available.",
      },
    ],
  },
};
