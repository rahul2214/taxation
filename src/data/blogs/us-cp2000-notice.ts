import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const cp2000NoticePost: BlogPost = {
  id: "37",
  slug: "us-cp2000-notice",
  title: "CP2000 Notice: What It Means and How to Respond",
  excerpt: "A CP2000 means income reported to the IRS didn't match your return. It's a proposal, not a bill or an audit. How to check it, when to agree or disagree, the documents to send and what happens if you don't respond.",
  category: "IRS Updates",
  tags: ["CP2000", "IRS Notice", "Underreported Income", "1099 Mismatch", "Notice of Deficiency", "IRS Response"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-irs-letter-guide",
    "us-irs-payment-plan",
    "crypto-capital-gains-tax-rules-2026",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "CP2000 Notice: What It Means and How to Respond",
    metaDescription: "Got a CP2000? It's a proposed change, not a bill. How to check it, agree or disagree, what to send, the deadline and what happens if you ignore it.",
    keywords: [
      "cp2000",
      "cp2000 response",
      "irs underreported income",
      "cp2000 agree or disagree",
      "irs notice cp2000",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A CP2000 is issued when income or payments reported by employers, banks or brokers don't match your return. It proposes a change; it isn't a bill or an audit.",
    "You usually have 30 days from the notice date to respond (60 if you live abroad). You can agree, partly agree or disagree.",
    "If you agree and have nothing else to report, you don't need to amend your return.",
    "If you don't respond, the IRS sends a statutory notice of deficiency, after which the tax is assessed unless you go to Tax Court.",
  ],
  sources: [
    { label: "IRS: Understanding your CP2000 series notice", url: "https://www.irs.gov/individuals/understanding-your-cp2000-series-notice" },
    { label: "IRS Topic no. 652: Notice of underreported income, CP2000", url: "https://www.irs.gov/taxtopics/tc652" },
    { label: "Taxpayer Advocate Service: Notice CP2000", url: "https://www.taxpayeradvocate.irs.gov/notices/cp-2000/" },
    { label: "IRS Publication 5181: Tax Return Reviews by Mail", url: "https://www.irs.gov/pub/irs-pdf/p5181.pdf" },
  ],
  content: {
    introduction: "The IRS matches every W-2 and 1099 it receives against the returns people file. When something doesn't line up, it sends a CP2000, also called an underreporter inquiry. The notice shows what you reported, what third parties reported, and the extra tax, interest and penalty the IRS proposes. Many CP2000s are correct, but many are not, and the response you send decides which version stands.",
    sections: [
      {
        heading: "What the notice shows",
        body: [
          "A CP2000 lists each item that didn't match: for example, a Form 1099-B from a broker, a 1099-NEC from a client, a 1099-INT from a bank or a 1099-R from a retirement plan. For each, it shows the amount reported to the IRS and the amount on your return. It then shows the proposed change to income, tax, credits or payments, any accuracy-related penalty, and interest.",
          "It also includes a response form with checkboxes to agree, partly agree or disagree, and the date by which the IRS needs your answer.",
        ],
      },
      {
        heading: "Common reasons, and common mistakes in the notice",
        body: [
          "Genuine omissions: a 1099 that arrived after you filed, a second job's W-2, interest from an account you forgot, or freelance income that wasn't fully reported. Since 2026 businesses only issue a 1099-NEC at $2,000 or more, so the IRS sees fewer small payments, but the ones it does see are matched; see [the 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
          "Mismatches where you don't owe the full amount: stock or crypto sales reported with no cost basis, so the IRS treats the whole sale price as profit; income you reported on a different line or schedule; a 1099 issued under your number for someone else's income; or a retirement distribution that was rolled over.",
        ],
        tip: "Cost basis is the most common CP2000 error. If the notice taxes the full proceeds of a sale, send the brokerage statement or your own records showing what you paid. The proposed tax often falls dramatically.",
      },
      {
        heading: "How to respond",
        body: [
          "If you agree: sign the response form and return it, and pay or set up a payment plan (see [IRS payment plans](/blogs/us-irs-payment-plan)). If the notice is correct and you have nothing else to report, you don't need to file an amended return; the IRS makes the change.",
          "If you partly agree or disagree: check the box, explain in a short signed statement which items you dispute and why, and attach copies of supporting documents, such as corrected 1099s, brokerage basis reports, rollover statements or proof that income was already reported. Send it by the response date using the address or fax number on the notice, and keep copies.",
          "If you have other changes to make, such as a missed deduction or credit, you can include a Form 1040-X marked \"CP2000\" at the top with your response.",
        ],
      },
      {
        heading: "Deadlines and what happens next",
        body: [
          "You usually have 30 days from the date on the notice (60 days if your address is outside the US). If you need more time to gather documents, call the number on the notice before the deadline and ask.",
          "After reviewing your response, the IRS may accept your return as filed, accept part of your response, or ask for more information. If you don't respond, or it doesn't accept your explanation, it sends a statutory notice of deficiency (CP3219A). You then have 90 days to petition the US Tax Court, or the tax is assessed and goes to collection.",
        ],
      },
      {
        heading: "Penalties and getting help",
        body: [
          "Many CP2000s include a 20% accuracy-related penalty on the extra tax. If you had reasonable cause, for example you relied on an incorrect form, explain it in your response and ask for the penalty to be removed.",
          "Consider help if the amount is large, several years are involved, the issue concerns investments or business income, or you've already received a notice of deficiency. See [how to read any IRS letter](/blogs/us-irs-letter-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Is a CP2000 an audit?",
        answer: "No. It's an automated proposal to adjust your return based on information returns such as W-2s and 1099s. It doesn't mean your whole return is being examined.",
      },
      {
        question: "How long do I have to respond to a CP2000?",
        answer: "Usually 30 days from the date on the notice, or 60 days if you live outside the US. Call the number on the notice before the deadline if you need more time.",
      },
      {
        question: "Do I need to amend my return if I agree with a CP2000?",
        answer: "No, not if the notice is correct and you have nothing else to report. Sign and return the response form and pay; the IRS makes the adjustment.",
      },
      {
        question: "What if I ignore a CP2000?",
        answer: "The IRS sends a statutory notice of deficiency. If you don't petition the Tax Court within 90 days, the tax, penalty and interest are assessed and collection begins.",
      },
    ],
  },
};
