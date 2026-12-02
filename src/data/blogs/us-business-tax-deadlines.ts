import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const businessTaxDeadlinesPost: BlogPost = {
  id: "12",
  slug: "us-business-tax-deadlines",
  title: "Business Tax Deadlines 2027: Calendar for LLCs, S Corps and C Corps",
  excerpt: "Every federal business tax deadline in 2027 for calendar-year businesses: 1099s and W-2s, S corporation and partnership returns, C corporation returns, payroll returns, estimated taxes and extensions.",
  category: "Small Business",
  tags: ["Tax Deadlines", "S Corp", "Partnership", "C Corp", "Form 7004", "Payroll Tax"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-1099-nec-threshold",
    "llc-vs-scorp-tax-savings-guide",
    "us-form-w9-backup-withholding",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Business Tax Deadlines 2027: LLC, S Corp & C Corp Calendar",
    metaDescription: "2027 business tax deadlines: W-2s and 1099-NEC (Feb 1), S corp and partnership returns (Mar 15), C corps (Apr 15), payroll, estimates and extensions.",
    keywords: [
      "business tax deadlines 2027",
      "s corp deadline 2027",
      "partnership return due date",
      "corporate tax due date",
      "form 7004 deadline",
      "form 941 due dates",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "S corporation (Form 1120-S) and partnership (Form 1065) returns for 2026 are due Monday, March 15, 2027.",
    "C corporation returns (Form 1120) and individual returns, including Schedule C and single-member LLCs, are due Thursday, April 15, 2027.",
    "W-2s and 1099-NECs for 2026 are due Monday, February 1, 2027, because January 31 is a Sunday.",
    "Form 7004 extends business returns by six months (to September 15 or October 15, 2027) but never extends the time to pay.",
  ],
  sources: [
    { label: "IRS: Publication 509, Tax Calendars", url: "https://www.irs.gov/publications/p509" },
    { label: "IRS: About Form 7004", url: "https://www.irs.gov/forms-pubs/about-form-7004" },
    { label: "IRS: General Instructions for Certain Information Returns", url: "https://www.irs.gov/instructions/i1099gi" },
    { label: "IRS: Instructions for Form 941", url: "https://www.irs.gov/instructions/i941" },
  ],
  content: {
    introduction: "Business deadlines depend on how your business is taxed, not on what it is called. An LLC can file as a sole proprietor, a partnership, an S corporation or a C corporation, and each has a different due date. The dates below are for calendar-year businesses filing 2026 returns in 2027, with weekend dates already moved to the next business day. Fiscal-year businesses and state returns follow their own schedules.",
    sections: [
      {
        heading: "Which deadline applies to your business",
        body: [
          "Sole proprietors and single-member LLCs that haven't elected corporate tax treatment report business income on Schedule C of the owner's Form 1040, due April 15, 2027. Multi-member LLCs and partnerships file Form 1065, due March 15, 2027. S corporations, including LLCs that elected S status, file Form 1120-S, also due March 15, 2027. C corporations file Form 1120, due April 15, 2027.",
          "The March deadline for partnerships and S corporations exists so owners receive their Schedule K-1s in time to file their personal returns in April. Not sure which structure fits? See [LLC vs S corp](/blogs/llc-vs-scorp-tax-savings-guide).",
        ],
      },
      {
        heading: "January and February 2027",
        body: [
          "January 15 (Friday): fourth-quarter 2026 estimated tax payment for individuals, including sole proprietors, partners and S corporation shareholders.",
          "February 1 (Monday): Forms W-2 to employees and, with Form W-3, to the Social Security Administration. Forms 1099-NEC to contractors and to the IRS. Forms 1099-MISC to recipients. Form 941 for the fourth quarter of 2026, and Form 940 (annual federal unemployment tax) for 2026. For 2026 payments, 1099-NEC and most 1099-MISC forms are only required at $2,000 or more; see [the new 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
        ],
        tip: "If you deposited all your Form 941 or 940 taxes on time and in full, those two returns get an extra 10 days, to February 10, 2027. The W-2 and 1099-NEC deadline does not move.",
      },
      {
        heading: "March 2027",
        body: [
          "March 1 (Monday): paper Forms 1099-MISC and other paper information returns to the IRS, since February 28 is a Sunday.",
          "March 15 (Monday): Form 1120-S for S corporations and Form 1065 for partnerships and multi-member LLCs, with Schedule K-1s to owners. This is also the deadline to file Form 7004 to extend these returns, and the usual deadline for a calendar-year business to file Form 2553 if it wants S corporation status to apply from January 1, 2027.",
          "March 31 (Wednesday): electronically filed Forms 1099-MISC and other information returns due to the IRS.",
        ],
      },
      {
        heading: "April to June 2027",
        body: [
          "April 15 (Thursday): Form 1120 for calendar-year C corporations and Form 1040 for individuals, including Schedule C businesses. File Form 7004 (corporations) or Form 4868 (individuals) by this date to extend. First-quarter 2027 estimated tax payments are due for individuals and corporations.",
          "April 30 (Friday): Form 941 for the first quarter of 2027.",
          "June 15 (Tuesday): second-quarter 2027 estimated tax payments for individuals and corporations.",
        ],
      },
      {
        heading: "July to December 2027",
        body: [
          "August 2 (Monday): Form 941 for the second quarter, since July 31 is a Saturday.",
          "September 15 (Wednesday): extended Forms 1120-S and 1065 due; third-quarter estimated tax payments for individuals and corporations.",
          "October 15 (Friday): extended Forms 1120 and 1040 due.",
          "November 1 (Monday): Form 941 for the third quarter, since October 31 is a Sunday.",
          "December 15 (Wednesday): fourth-quarter estimated tax payment for calendar-year C corporations. Individuals' fourth-quarter 2027 payment falls in mid-January 2028; January 15, 2028 is a Saturday, so check the IRS calendar for the exact date.",
        ],
      },
      {
        heading: "Extensions and penalties",
        body: [
          "Form 7004 gives most business returns an automatic six-month extension: S corporation and partnership returns move to September 15, 2027, and calendar-year C corporation returns to October 15, 2027. It extends the time to file, not to pay. Tax not paid by the original deadline accrues interest and late-payment penalties.",
          "Late partnership and S corporation returns carry a monthly penalty for each owner, even when the business owes no tax itself, so filing Form 7004 by March 15 matters even for small businesses with only two owners.",
        ],
        tip: "States set their own deadlines and many require a separate extension request. Put your state dates on the same calendar; our [state income tax guide](/blogs/us-state-income-tax-guide) is a good starting point.",
      },
    ],
    faq: [
      {
        question: "When is the S corp tax return due in 2027?",
        answer: "Form 1120-S for the 2026 tax year is due Monday, March 15, 2027. With Form 7004 filed by that date, the deadline moves to Wednesday, September 15, 2027.",
      },
      {
        question: "When is the C corporation tax return due in 2027?",
        answer: "A calendar-year C corporation's Form 1120 for 2026 is due Thursday, April 15, 2027, or October 15, 2027 with a Form 7004 extension.",
      },
      {
        question: "When is a single-member LLC tax return due?",
        answer: "A single-member LLC taxed as a sole proprietorship reports on Schedule C of the owner's Form 1040, due April 15, 2027. If it elected S corporation status, it files Form 1120-S by March 15, 2027.",
      },
      {
        question: "Does an extension give me more time to pay?",
        answer: "No. Form 7004 and Form 4868 extend the filing deadline only. Pay your estimated balance by the original due date to avoid interest and late-payment penalties.",
      },
    ],
  },
};
