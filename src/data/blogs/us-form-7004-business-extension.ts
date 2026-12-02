import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form7004BusinessExtensionPost: BlogPost = {
  id: "23",
  slug: "us-form-7004-business-extension",
  title: "Form 7004: How to Extend a Business Tax Return",
  excerpt: "Form 7004 gives S corporations, partnerships and C corporations an automatic six-month extension to file. Here is who uses it, the 2027 deadlines, how to file it, and why it never extends the time to pay.",
  category: "Small Business",
  tags: ["Form 7004", "Business Tax Extension", "Form 1120-S", "Form 1065", "Form 1120", "Tax Deadlines"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "6 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-business-tax-deadlines",
    "us-llc-taxation-guide",
    "us-small-business-tax-guide",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Form 7004: How to File a Business Tax Extension (2027)",
    metaDescription: "File Form 7004 to extend Form 1120-S, 1065 or 1120 by six months. The 2027 deadlines (March 15 and April 15), how to file, what to pay and common mistakes.",
    keywords: [
      "form 7004",
      "business tax extension",
      "extend 1120-s",
      "extend 1065",
      "form 7004 deadline 2027",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Form 7004 is the automatic extension for business returns: Forms 1120-S, 1065, 1120 and several others. Sole proprietors and single-member LLCs use Form 4868 instead.",
    "File it by the return's original due date: March 15, 2027 for 2026 S corporation and partnership returns, April 15, 2027 for calendar-year C corporations.",
    "The extension is automatic and needs no reason or signature, but it only extends the time to file, not to pay.",
    "Partnership and S corporation owners still need their K-1s, so an extended business return can delay the owners' personal returns too.",
  ],
  sources: [
    { label: "IRS: About Form 7004", url: "https://www.irs.gov/forms-pubs/about-form-7004" },
    { label: "IRS: Instructions for Form 7004", url: "https://www.irs.gov/instructions/i7004" },
    { label: "IRS Publication 509: Tax Calendars", url: "https://www.irs.gov/publications/p509" },
  ],
  content: {
    introduction: "When a business return won't be ready by its deadline, Form 7004 buys six more months. It is automatic: the IRS doesn't approve it or ask for a reason. But it has to be filed on time, it applies to the business's return only, and it doesn't stop interest and penalties on tax that isn't paid by the original date.",
    sections: [
      {
        heading: "Who uses Form 7004",
        body: [
          "Form 7004 covers most business income tax and information returns, including Form 1120-S for S corporations, Form 1065 for partnerships and multi-member LLCs, Form 1120 for C corporations, and Form 1041 for estates and trusts. You list the code for the specific return you are extending, and you file a separate Form 7004 for each return.",
          "It does not cover individual returns. Sole proprietors and single-member LLCs reported on Schedule C use Form 4868 to extend the owner's Form 1040. Not sure which return your business files? See [how an LLC is taxed](/blogs/us-llc-taxation-guide), or our [Form 1120-S guide](/blogs/us-form-1120s-s-corp-return) for S corporations.",
        ],
      },
      {
        heading: "2027 deadlines for calendar-year businesses",
        body: [
          "S corporations (Form 1120-S) and partnerships (Form 1065): file Form 7004 by Monday, March 15, 2027. The extended deadline is Wednesday, September 15, 2027.",
          "C corporations (Form 1120): file Form 7004 by Thursday, April 15, 2027. The extended deadline is Friday, October 15, 2027.",
          "Fiscal-year businesses use the same pattern, counted from the end of their tax year. See the whole year in [business tax deadlines 2027](/blogs/us-business-tax-deadlines).",
        ],
        tip: "Many states don't accept the federal Form 7004 and need their own extension form, often by the same date. Check your state's rules when you file the federal one.",
      },
      {
        heading: "How to file it",
        body: [
          "Most businesses file Form 7004 electronically through tax software or a tax professional, which gives an immediate acknowledgment. Paper filing is still allowed, sent to the address in the instructions for your state and return type.",
          "The form asks for the business name, EIN and address, the return code, the tax year, and, for C corporations and others that owe tax, an estimate of the total tax, payments made so far and the balance due. No signature or explanation is required.",
        ],
      },
      {
        heading: "Paying while on extension",
        body: [
          "A C corporation must estimate its 2026 tax and pay any balance by April 15, 2027, through EFTPS or another electronic method. Interest runs on any tax unpaid after that date, and a late-payment penalty applies if too little was paid.",
          "S corporations and partnerships usually owe no federal income tax themselves, so for them Form 7004 is mainly about avoiding late-filing penalties. Those penalties are charged per owner per month, so even a two-owner partnership can face a large penalty for a short delay.",
        ],
      },
      {
        heading: "The knock-on effect for owners",
        body: [
          "When a partnership or S corporation extends, its owners won't receive their K-1s until the business files. Owners then usually need to extend their own returns with Form 4868 by April 15, 2027, and pay an estimate of their personal tax by that date.",
          "Plan for it: ask the business for an estimate of each owner's share of income before April, so that personal extension payments are close to the real figure.",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Filing after the original due date: a late Form 7004 is invalid, and the late-filing penalty is counted from the original date. Using the wrong return code, or a single Form 7004 for two different returns. Assuming the extension also covers payroll returns, 1099s or W-2s; it doesn't.",
          "Owners often also miss that an S corporation election (Form 2553) has its own deadline, unaffected by an extension. See [how an LLC is taxed](/blogs/us-llc-taxation-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "When is Form 7004 due in 2027?",
        answer: "By the original due date of the return: March 15, 2027 for 2026 Forms 1120-S and 1065, and April 15, 2027 for a calendar-year Form 1120.",
      },
      {
        question: "Does Form 7004 extend the time to pay?",
        answer: "No. It extends only the time to file. Any tax owed must be paid by the original due date to avoid interest and late-payment penalties.",
      },
      {
        question: "Can a single-member LLC use Form 7004?",
        answer: "Not if it is a disregarded entity reported on Schedule C. The owner extends their personal return with Form 4868. A single-member LLC that elected S or C corporation status uses Form 7004.",
      },
      {
        question: "Is a Form 7004 extension automatic?",
        answer: "Yes. If it is filed correctly by the due date, the IRS grants the six-month extension automatically, with no reason or signature needed.",
      },
    ],
  },
};
