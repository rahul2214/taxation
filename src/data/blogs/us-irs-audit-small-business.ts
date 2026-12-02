import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsAuditSmallBusinessPost: BlogPost = {
  id: "117",
  slug: "us-irs-audit-small-business",
  title: "IRS Audit: What Triggers One and How a Small Business Should Prepare",
  excerpt: "Most IRS audits of small businesses are about substantiation: can you prove the income and deductions on the return? How returns are selected, the types of audits, the red flags examiners look for, how to respond to an audit letter, and your rights during the process.",
  category: "IRS Updates",
  tags: ["IRS Audit", "Small Business", "Tax Examination", "Audit Triggers", "Substantiation", "Taxpayer Rights"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-letter-guide",
    "us-small-business-bookkeeping",
    "us-cp2000-notice",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Audit: What Triggers One and How to Prepare",
    metaDescription: "How the IRS selects small business returns for audit, correspondence vs field audits, common red flags, how to respond to an audit letter and your rights.",
    keywords: [
      "irs audit",
      "irs audit triggers",
      "small business audit",
      "how to prepare for irs audit",
      "irs correspondence audit",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Returns are selected mainly by computer scoring, mismatches with information returns, and links to other audited returns, not at random.",
    "Most audits are by mail and focus on a few items; field audits at your business are rarer and broader.",
    "Common red flags include unreported 1099 income, large or round-number deductions relative to income, repeated losses, vehicle and meal expenses, and cash-heavy businesses.",
    "Respond by the deadline, provide only what's requested, and consider representation by a CPA, enrolled agent or attorney.",
  ],
  sources: [
    { label: "IRS: IRS audits", url: "https://www.irs.gov/businesses/small-businesses-self-employed/irs-audits" },
    { label: "IRS: Publication 556, Examination of Returns, Appeal Rights and Claims for Refund", url: "https://www.irs.gov/publications/p556" },
    { label: "IRS: Taxpayer Bill of Rights", url: "https://www.irs.gov/taxpayer-bill-of-rights" },
    { label: "IRS: Publication 1, Your Rights as a Taxpayer", url: "https://www.irs.gov/publications/p1" },
  ],
  content: {
    introduction: "An audit letter is stressful, but for a small business that has kept reasonable records, it's usually manageable. An IRS examination is a review of whether the return's figures are supported. Most audits ask about a handful of items, and many end with no change or a small adjustment. The outcome depends largely on the documents you can produce and how you respond.",
    sections: [
      {
        heading: "How returns are selected",
        body: [
          "Computer scoring: the IRS scores returns using formulas that compare them with norms for similar taxpayers; returns with unusual figures are more likely to be reviewed.",
          "Information matching: income on the return is compared with W-2s, 1099-NEC, 1099-K and other forms. Mismatches often produce a [CP2000 notice](/blogs/us-cp2000-notice) rather than a full audit.",
          "Related examinations: if a business partner, investor or transaction partner is audited, related returns may be reviewed.",
          "Compliance initiatives: the IRS runs campaigns on specific issues, such as certain credits or industries, and selects returns that fit them.",
        ],
      },
      {
        heading: "Types of audits",
        body: [
          "Correspondence audit: conducted by mail, usually about specific items such as a credit, a deduction category or unreported income. You send documents and an explanation.",
          "Office audit: an interview at an IRS office, often covering several items for small businesses and individuals.",
          "Field audit: a revenue agent visits your business or your representative's office and may review the books broadly. These are more common for larger or more complex businesses.",
          "The IRS generally has three years from filing to assess additional tax, six if income was understated by more than 25%, and no limit for fraud or unfiled returns.",
        ],
      },
      {
        heading: "Red flags for small businesses",
        body: [
          "Income: unreported 1099 or 1099-K income, large cash receipts, or deposits that exceed reported income.",
          "Deductions out of line with income or the industry: high vehicle use percentages (claiming 100% business use of the only family car), large meal and travel expenses, a home office in a home without separate space, or round-number estimates.",
          "Losses: several years of Schedule C losses, especially alongside a well-paid job, can lead the IRS to question whether the activity is a business or a hobby.",
          "Owner pay: S corporation owners taking distributions with little or no salary; see [reasonable salary](/blogs/us-s-corp-reasonable-salary).",
          "Worker classification and payroll: contractors who look like employees, or unpaid payroll taxes.",
          "Large refundable credits or credits marketed by promoters.",
        ],
        tip: "The best audit preparation happens all year: a separate business bank account, receipts attached to transactions, a mileage log and a monthly reconciliation. Our [bookkeeping guide](/blogs/us-small-business-bookkeeping) covers the system.",
      },
      {
        heading: "Responding to an audit letter",
        body: [
          "Confirm it's genuine: the IRS begins audits by mail, not by phone call or email, and never demands immediate payment by gift card or wire. Check the letter against your online account or by calling the IRS number listed on irs.gov.",
          "Note the deadline and what's requested. Request more time if needed; extensions are commonly granted when asked for before the deadline.",
          "Gather records for each item: receipts, invoices, bank statements, logs and contracts. Organize them by item and provide copies, never originals. Answer what's asked and don't volunteer unrelated material.",
          "Consider representation: a CPA, enrolled agent or attorney can handle communication with Form 2848 authorization, so you don't have to attend meetings yourself. Our [IRS letter guide](/blogs/us-irs-letter-guide) covers notices in general.",
        ],
      },
      {
        heading: "Outcomes and your rights",
        body: [
          "An audit ends with no change, an agreed change (you sign and pay or arrange payment), or a disagreement. If you disagree, you can request a meeting with the examiner's manager, go to the IRS Independent Office of Appeals, or after a notice of deficiency, petition the Tax Court within 90 days.",
          "Under the Taxpayer Bill of Rights, you have the right to be informed, to quality service, to pay no more than the correct amount, to challenge the IRS's position, to appeal, to finality, to privacy, to confidentiality, to retain representation and to a fair system. Penalties may be reduced with reasonable cause.",
        ],
      },
    ],
    faq: [
      {
        question: "What triggers an IRS audit for small businesses?",
        answer: "Common triggers include unreported 1099 income, deductions out of line with income or the industry, high vehicle or meal expenses, repeated losses, cash-heavy operations and S corp owners with little or no salary.",
      },
      {
        question: "How far back can the IRS audit?",
        answer: "Generally three years from filing, six years if income was understated by more than 25%, and without limit for fraud or unfiled returns.",
      },
      {
        question: "Does the IRS call to start an audit?",
        answer: "No. The IRS begins audits by mail. Be wary of calls or emails claiming to be an IRS audit.",
      },
      {
        question: "Should I hire someone to represent me in an audit?",
        answer: "It often helps. A CPA, enrolled agent or tax attorney can communicate with the IRS for you, organize records and argue technical points, especially in office or field audits.",
      },
    ],
  },
};
