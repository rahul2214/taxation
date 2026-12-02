import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const cashVsAccrualAccountingPost: BlogPost = {
  id: "88",
  slug: "us-cash-vs-accrual-accounting",
  title: "Cash vs Accrual Accounting: Which Method Should Your Business Use?",
  excerpt: "Cash accounting records money when it moves; accrual records it when it's earned or owed. How each works, a worked example, who must use accrual (the $32 million test for 2026), the tax timing differences, and how to change methods.",
  category: "Small Business",
  tags: ["Cash Method", "Accrual Method", "Accounting Methods", "Bookkeeping", "Gross Receipts Test", "Form 3115"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-bookkeeping",
    "us-month-end-close-checklist",
    "us-small-business-chart-of-accounts",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Cash vs Accrual Accounting: Which Should Your Business Use?",
    metaDescription: "Cash vs accrual accounting with an example: tax timing, who must use accrual under the $32 million 2026 test, inventory rules and switching methods.",
    keywords: [
      "cash vs accrual accounting",
      "cash basis vs accrual basis",
      "cash method of accounting irs",
      "gross receipts test 2026",
      "change accounting method form 3115",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Cash method: income counts when received and expenses when paid. Accrual method: income counts when earned and expenses when incurred.",
    "Most small businesses can use the cash method for taxes; C corporations and partnerships with C corporation partners must use accrual if their average annual gross receipts exceed $32 million for 2026.",
    "Cash accounting gives more control over the timing of taxable income; accrual gives a truer picture of profitability.",
    "Changing methods for tax purposes generally requires filing Form 3115, often under automatic consent procedures.",
  ],
  sources: [
    { label: "IRS: Publication 538, Accounting Periods and Methods", url: "https://www.irs.gov/publications/p538" },
    { label: "Cornell LII: 26 U.S. Code § 448", url: "https://www.law.cornell.edu/uscode/text/26/448" },
    { label: "IRS: About Form 3115", url: "https://www.irs.gov/forms-pubs/about-form-3115" },
  ],
  content: {
    introduction: "Every business chooses a method of accounting, whether it realizes it or not. The method decides in which year income and expenses count, both in your books and on your tax return. For most small businesses, the cash method is simpler and allowed for tax purposes. But accrual accounting gives a clearer picture of how the business is really doing, and larger or inventory-heavy businesses may need it. Here's how to choose.",
    sections: [
      {
        heading: "How the two methods work",
        body: [
          "Cash method: you record income when you actually or constructively receive it (a check in hand or money in your account counts, even if you don't deposit it), and expenses when you pay them. Prepaid expenses that create a benefit beyond about 12 months may still have to be spread out.",
          "Accrual method: you record income when you've earned it and the amount can be determined with reasonable accuracy, generally when you deliver the goods or services or send the invoice, and expenses when the liability is fixed and the goods or services have been provided, regardless of when money moves.",
          "Example: a consultant invoices $20,000 for December work and is paid in January. Under the cash method, the income belongs to January's year; under accrual, to December's. A $3,000 bill for December software, paid in January, follows the same pattern.",
        ],
      },
      {
        heading: "Who can use the cash method",
        body: [
          "Sole proprietors, partnerships without C corporation partners, and S corporations can generally use the cash method regardless of size, unless they're tax shelters.",
          "C corporations and partnerships with a C corporation partner can use it if they meet the gross receipts test: average annual gross receipts for the three prior tax years of no more than $32 million for tax years beginning in 2026 (up from $31 million for 2025).",
          "Businesses with inventory that meet the same gross receipts test can use the cash method and treat inventory as non-incidental materials and supplies, or follow their books, instead of full inventory accounting.",
          "You can use different methods for separate businesses, and books kept for lenders or investors can differ from the tax method, as long as you reconcile them.",
        ],
      },
      {
        heading: "Tax timing: why it matters",
        body: [
          "The cash method lets you manage timing near year-end: sending invoices later or paying bills earlier shifts income or deductions between years, within limits (you can't simply refuse a payment that's available to you). Growing service businesses often pay less tax in early years because receivables aren't taxed until collected.",
          "Under accrual, you may owe tax on income you haven't collected yet, but you can deduct expenses you haven't paid. Bad debts are deductible under accrual when they become worthless; under cash, unpaid invoices were never income, so there's nothing to deduct.",
        ],
        tip: "If you're on the cash method, run an accounts receivable report alongside your profit and loss. Cash-basis profit can look strong or weak depending on when clients paid, which hides how the business is actually performing.",
      },
      {
        heading: "Which should you choose?",
        body: [
          "Cash suits freelancers, consultants and most small service businesses: it's simpler, matches the bank account, and offers timing flexibility.",
          "Accrual suits businesses with significant receivables or payables, inventory, long projects, or outside investors and lenders who want GAAP-style financial statements. Many businesses keep accrual books for management and file taxes on the cash method where allowed.",
          "Whatever you choose, set your bookkeeping and [chart of accounts](/blogs/us-small-business-chart-of-accounts) up to match, and use your [month-end close](/blogs/us-month-end-close-checklist) to record accruals if you need them.",
        ],
      },
      {
        heading: "Changing methods",
        body: [
          "A new business chooses its method by filing its first return using it. To change later for tax purposes, you generally file Form 3115. Many common changes, such as a small business switching from accrual to cash under the gross receipts test, qualify for automatic consent, with no user fee, if filed with the return for the year of change.",
          "A change usually requires a section 481(a) adjustment so that no income or expense is counted twice or skipped. A positive adjustment (more income) is generally spread over four years; a negative one is taken in the year of change. Our [bookkeeping guide](/blogs/us-small-business-bookkeeping) covers the day-to-day side.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the difference between cash and accrual accounting?",
        answer: "Cash accounting records income when received and expenses when paid. Accrual accounting records income when earned and expenses when incurred, regardless of when money changes hands.",
      },
      {
        question: "Can my business use the cash method for taxes?",
        answer: "Most small businesses can. C corporations and partnerships with C corporation partners must meet the gross receipts test: average annual gross receipts of $32 million or less for 2026.",
      },
      {
        question: "Which method is better for taxes?",
        answer: "The cash method often defers tax for growing businesses and gives more control over timing. Accrual can be better when expenses are owed before they're paid or when you need GAAP-style financial statements.",
      },
      {
        question: "How do I change my accounting method?",
        answer: "Generally by filing Form 3115 with your return. Many changes qualify for automatic consent, and a section 481(a) adjustment prevents income or expenses from being duplicated or omitted.",
      },
    ],
  },
};
