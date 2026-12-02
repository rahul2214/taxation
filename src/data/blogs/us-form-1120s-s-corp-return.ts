import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form1120sReturnPost: BlogPost = {
  id: "48",
  slug: "us-form-1120s-s-corp-return",
  title: "How to File Form 1120-S: S Corporation Tax Return Guide",
  excerpt: "Form 1120-S is due March 15, 2027 for calendar-year S corporations. What goes on it, how Schedule K-1 passes income to shareholders, reasonable salary, shareholder basis, distributions and the most common mistakes.",
  category: "Small Business",
  tags: ["Form 1120-S", "S Corporation", "Schedule K-1", "Shareholder Basis", "Form 7203", "Reasonable Compensation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "llc-vs-scorp-tax-savings-guide",
    "us-form-7004-business-extension",
    "us-business-tax-deadlines",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Form 1120-S: How to File an S Corp Tax Return (2027)",
    metaDescription: "How to file Form 1120-S for 2026: the March 15, 2027 deadline, Schedule K-1, reasonable salary, shareholder basis (Form 7203) and common mistakes.",
    keywords: [
      "form 1120-s",
      "s corp tax return",
      "schedule k-1 s corp",
      "1120-s due date 2027",
      "form 7203",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Form 1120-S for 2026 is due Monday, March 15, 2027, or September 15, 2027 with a Form 7004 extension filed by March 15.",
    "The S corporation usually pays no federal income tax; profit passes to shareholders on Schedule K-1 and is taxed on their personal returns.",
    "Shareholder-employees must be paid a reasonable salary through payroll before taking distributions.",
    "Shareholders track their basis, often on Form 7203, which limits deductible losses and decides whether distributions are tax-free.",
  ],
  sources: [
    { label: "IRS: About Form 1120-S", url: "https://www.irs.gov/forms-pubs/about-form-1120-s" },
    { label: "IRS: Instructions for Form 1120-S", url: "https://www.irs.gov/instructions/i1120s" },
    { label: "IRS: About Form 7203, S Corporation Shareholder Stock and Debt Basis Limitations", url: "https://www.irs.gov/forms-pubs/about-form-7203" },
    { label: "IRS: Wage compensation for S corporation officers", url: "https://www.irs.gov/newsroom/wage-compensation-for-s-corporation-officers" },
  ],
  content: {
    introduction: "Every S corporation, including an LLC taxed as one, files Form 1120-S each year, even if it had no income. The return calculates the company's profit or loss and hands each shareholder their share on Schedule K-1. Getting it right, and on time, matters for the owners' personal returns as much as for the business.",
    sections: [
      {
        heading: "Deadline and extension",
        body: [
          "For a calendar-year S corporation, Form 1120-S for 2026 is due Monday, March 15, 2027, and shareholders should receive their K-1s by the same date. File Form 7004 by March 15 for an automatic extension to September 15, 2027; see our [Form 7004 guide](/blogs/us-form-7004-business-extension).",
          "The late-filing penalty is charged per shareholder for each month the return is late, even when no tax is due, so a two-owner company that files a few months late can face a substantial penalty.",
        ],
      },
      {
        heading: "What goes on the return",
        body: [
          "Page 1 reports ordinary business income: gross receipts, cost of goods sold, and deductions such as officer compensation, salaries, rent, depreciation, advertising and other business expenses. The result is ordinary business income or loss.",
          "Schedule K summarizes all items that pass through to shareholders, including ordinary income, rental income, interest, dividends, capital gains, Section 179 deductions, charitable contributions and credits. Schedule K-1 then splits each item by ownership percentage. Schedules L, M-1 and M-2 reconcile the balance sheet, book income and retained earnings (the accumulated adjustments account), and are required unless the company qualifies for the small-company exception.",
          "Companies with foreign activities or owners with foreign items may also need Schedules K-2 and K-3.",
        ],
      },
      {
        heading: "Reasonable salary and payroll",
        body: [
          "Shareholders who work in the business must be paid [reasonable compensation](/blogs/us-s-corp-reasonable-salary) through payroll, with tax withheld and reported on W-2, before taking distributions; see [running payroll as an S corp owner](/blogs/us-s-corp-owner-payroll). Officer compensation is deducted on page 1, and Form 1125-E is required when gross receipts are $500,000 or more.",
          "Too low a salary is the most common S corporation issue the IRS raises. Document how you set it, based on duties, hours and market pay. See [S corp vs LLC](/blogs/llc-vs-scorp-tax-savings-guide) for how salary affects the tax saving.",
        ],
        tip: "Health insurance premiums paid for a shareholder who owns more than 2% are included in that shareholder's W-2 wages (box 1, not Social Security or Medicare wages). The shareholder can then usually take the self-employed health insurance deduction on their own return.",
      },
      {
        heading: "Shareholder basis and distributions",
        body: [
          "Each shareholder's stock basis starts with what they contributed, rises with their share of income and falls with losses, deductions and distributions. Basis limits the losses a shareholder can deduct and decides whether distributions are tax-free.",
          "Distributions up to basis are generally tax-free; distributions above basis are taxed as capital gain. Shareholders who claim a loss, receive a distribution, sell stock or receive a loan repayment from the company generally must attach Form 7203 to their personal return.",
          "Distributions should be in proportion to ownership. Disproportionate distributions can suggest a second class of stock, which could threaten the S election.",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Missing the March 15 deadline or forgetting Form 7004. Paying no salary to working owners. Running personal expenses through the company. Not tracking basis until a loss or large distribution makes it urgent. Forgetting state returns: many states require their own S corporation return, and some charge entity-level tax (California charges S corporations a 1.5% franchise tax on net income).",
          "For the full calendar of payroll and business deadlines, see [business tax deadlines 2027](/blogs/us-business-tax-deadlines).",
        ],
      },
    ],
    faq: [
      {
        question: "When is Form 1120-S due in 2027?",
        answer: "March 15, 2027 for calendar-year S corporations filing 2026 returns. Form 7004 filed by that date extends the deadline to September 15, 2027.",
      },
      {
        question: "Does an S corporation pay tax?",
        answer: "Usually not at the federal level. Income passes through to shareholders on Schedule K-1. Some states tax S corporations directly, and certain built-in gains or excess passive income can be taxed federally.",
      },
      {
        question: "Do I have to file Form 1120-S if my S corp had no income?",
        answer: "Yes. Every S corporation must file Form 1120-S for each year its election is in effect, even with no income or activity.",
      },
      {
        question: "What is Form 7203?",
        answer: "The form S corporation shareholders use to calculate stock and debt basis. It's generally required when a shareholder claims a loss, receives a distribution, sells stock or receives a loan repayment from the company.",
      },
    ],
  },
};
