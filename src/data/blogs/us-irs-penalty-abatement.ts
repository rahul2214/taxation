import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsPenaltyAbatementPost: BlogPost = {
  id: "87",
  slug: "us-irs-penalty-abatement",
  title: "IRS Penalty Abatement: Automatic Relief, First-Time Abate and Reasonable Cause",
  excerpt: "Many IRS penalties can be removed, and since summer 2026 some are waived automatically. How the new Automatic Exemption from Penalty replaces first-time abatement, what counts as reasonable cause, which penalties qualify, how to ask, and what happens to interest.",
  category: "IRS Updates",
  tags: ["Penalty Abatement", "First-Time Abate", "Reasonable Cause", "IRS Penalties", "Form 843", "Late Filing"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-cp14-notice-balance-due",
    "us-unfiled-tax-returns",
    "us-irs-letter-guide",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Penalty Abatement: Automatic Relief and Reasonable Cause",
    metaDescription: "IRS penalty relief in 2026: the new automatic exemption replacing first-time abate, reasonable cause examples, which penalties qualify and how to ask.",
    keywords: [
      "irs penalty abatement",
      "first time penalty abatement",
      "automatic exemption from penalty",
      "reasonable cause penalty relief",
      "irs penalty relief letter",
      "form 843 penalty abatement",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For taxpayers with three prior years of timely filing and payment, the IRS's new Automatic Exemption from Penalty (AEP) waives failure-to-file, failure-to-pay and failure-to-deposit penalties automatically, starting with 2025 returns. It fully replaces first-time abatement for returns due on or after January 1, 2027.",
    "Reasonable cause relief applies when you exercised ordinary care but couldn't comply because of circumstances such as serious illness, disaster or reliance on incorrect IRS advice.",
    "Estimated tax penalties and accuracy-related penalties don't qualify for AEP or first-time abatement.",
    "Interest on the tax itself is rarely removed, but interest on abated penalties goes with them.",
  ],
  sources: [
    { label: "IRS: Penalty relief", url: "https://www.irs.gov/payments/penalty-relief" },
    { label: "IRS: Administrative penalty relief (AEP and first-time abate)", url: "https://www.irs.gov/payments/administrative-penalty-relief" },
    { label: "IRS: Automatic Exemption from Penalty, what taxpayers should know (FS-2026-12)", url: "https://www.irs.gov/newsroom/automatic-exemption-from-penalty-what-taxpayers-should-know" },
    { label: "IRS: Penalty relief for reasonable cause", url: "https://www.irs.gov/payments/penalty-relief-for-reasonable-cause" },
    { label: "IRS: About Form 843", url: "https://www.irs.gov/forms-pubs/about-form-843" },
  ],
  content: {
    introduction: "IRS penalties are added automatically, but they aren't always final. The IRS has two main forms of relief for people and businesses who filed or paid late: first-time abatement, which is close to automatic for taxpayers with a clean record, and reasonable cause, which depends on what happened. Many people never ask, and pay penalties they didn't need to. Here's how both work.",
    sections: [
      {
        heading: "Which penalties can be removed",
        body: [
          "The most common penalties that qualify for relief: failure to file (5% a month, up to 25%), failure to pay (0.5% a month, up to 25%), and failure to deposit payroll taxes (2% to 15%). Penalties for late partnership and S corporation returns, and some information return penalties, can also be abated.",
          "Harder to remove: the estimated tax penalty (relief is limited to narrow cases such as casualty, disaster, or retirement or disability in certain years), and accuracy-related penalties, which require showing reasonable cause and good faith for the position taken.",
        ],
      },
      {
        heading: "Automatic relief (AEP) and first-time abatement",
        body: [
          "For years, the IRS's most common relief was first-time abatement (FTA): if you had a clean compliance history for the prior three years, the IRS would remove failure-to-file, failure-to-pay and failure-to-deposit penalties for one period, but only if you asked. Many eligible people never did.",
          "In July 2026 the IRS began phasing in the Automatic Exemption from Penalty (AEP), which replaces FTA. If you file or pay late but filed on time and paid tax due for the three prior years (or 12 consecutive quarters for quarterly filers), the IRS doesn't assess those penalties at all, applying the relief while processing the original return. You get a notice explaining that the penalty wasn't assessed, and you don't need to respond.",
          "AEP applies to 2025 tax year returns and later and to 2026 quarterly returns and later, for Forms 1040, 1065 and 1120 and employment tax returns such as Forms 940, 941, 943, 944 and 945. It fully replaces FTA for eligible original returns due on or after January 1, 2027. It doesn't cover the estimated tax penalty, accuracy-related penalties, the daily delinquency penalty or information return penalties.",
          "During the transition, FTA remains available on request for earlier periods, such as 2024 returns. If you received a penalty notice but believe you qualify for AEP or FTA, call the number on the notice; for a balance-due notice like a [CP14](/blogs/us-cp14-notice-balance-due), relief is often granted on the call.",
        ],
        tip: "If you qualify for both reasonable cause and FTA for an older year, it can make sense to ask for reasonable cause first. A clean history is what earns automatic relief in future years, so it's worth protecting.",
      },
      {
        heading: "Reasonable cause",
        body: [
          "Reasonable cause means you exercised ordinary business care and prudence but still couldn't file or pay on time. Examples the IRS recognizes: serious illness, incapacity or death of the taxpayer or an immediate family member; fire, casualty, natural disaster or other disturbance; inability to obtain records despite trying; and reliance on incorrect written advice from the IRS. Reliance on a tax adviser can qualify in some cases, though not for simply missing a filing deadline.",
          "The explanation must cover the whole period: when the circumstance began, how it prevented compliance, and how quickly you complied once it ended. Documentation such as hospital records, insurance claims or a death certificate makes the request much stronger.",
          "Lack of money alone is generally not reasonable cause for failing to file, though financial hardship caused by circumstances beyond your control can support relief from the failure-to-pay penalty in some cases.",
        ],
      },
      {
        heading: "How to request relief",
        body: [
          "By phone: call the number on your notice. First-time abatement and simple reasonable-cause requests are often granted on the call.",
          "In writing: respond to the notice with a letter explaining the facts and requesting abatement, or file Form 843, Claim for Refund and Request for Abatement. Include the tax year, form type, penalty amount and supporting documents.",
          "If refused: you can ask for reconsideration or appeal to the IRS Independent Office of Appeals. If you've already paid the penalty, you can still request abatement and a refund within the refund time limits.",
        ],
      },
      {
        heading: "What happens to interest",
        body: [
          "Interest on unpaid tax is set by law and is generally only reduced in limited situations, such as unreasonable IRS errors or delays. When a penalty is abated, the interest charged on that penalty is removed too.",
          "If you're catching up on several years, our guide to [unfiled tax returns](/blogs/us-unfiled-tax-returns) explains the order to tackle them, and our [IRS letter guide](/blogs/us-irs-letter-guide) covers responding to notices.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the IRS Automatic Exemption from Penalty?",
        answer: "A program that began in summer 2026 and replaces first-time abatement. If you filed and paid on time for the three prior years, the IRS automatically doesn't assess failure-to-file, failure-to-pay or failure-to-deposit penalties on an eligible late return and sends a notice explaining it.",
      },
      {
        question: "What counts as reasonable cause for IRS penalties?",
        answer: "Circumstances beyond your control despite ordinary care, such as serious illness, a death in the family, a natural disaster, inability to get records, or incorrect written IRS advice.",
      },
      {
        question: "Can the estimated tax penalty be abated?",
        answer: "Rarely. Neither automatic relief nor first-time abatement applies to it, and relief is limited to specific situations such as casualty, disaster, or retirement or disability in certain cases.",
      },
      {
        question: "How do I request penalty abatement?",
        answer: "For 2025 and later returns, eligible relief is often applied automatically. Otherwise, call the number on your notice, send a written explanation, or file Form 843; first-time abatement for earlier years is often granted by phone.",
      },
    ],
  },
};
