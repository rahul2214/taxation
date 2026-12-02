import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const monthEndCloseChecklistPost: BlogPost = {
  id: "61",
  slug: "us-month-end-close-checklist",
  title: "Month-End Close Checklist for Small Businesses",
  excerpt: "A month-end close turns a month of transactions into numbers you can trust. A practical checklist for small businesses: reconciliations, receivables and payables, payroll, accruals, review and the tax items to check each month.",
  category: "Small Business",
  tags: ["Month-End Close", "Bookkeeping", "Reconciliation", "Financial Statements", "Small Business", "Checklist"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-bookkeeping",
    "us-small-business-chart-of-accounts",
    "us-quarterly-estimated-taxes",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Month-End Close Checklist for Small Businesses",
    metaDescription: "A practical month-end close checklist for small businesses: bank reconciliations, receivables, payables, payroll, accruals, review and tax items.",
    keywords: [
      "month end close checklist",
      "month end close process",
      "small business month end",
      "bank reconciliation checklist",
      "monthly bookkeeping checklist",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A close is a repeatable routine that finishes recording the month, reconciles every account, and produces reports you can act on.",
    "Reconciling bank, card and loan accounts to statements is the core step. If those balances are wrong, nothing else is reliable.",
    "Review the profit and loss statement and balance sheet for anything unusual before you lock the month.",
    "Tie the close to tax tasks: payroll deposits, sales tax returns and estimated tax set-asides.",
  ],
  sources: [
    { label: "IRS: Recordkeeping for small businesses", url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
    { label: "IRS: Publication 583, Starting a Business and Keeping Records", url: "https://www.irs.gov/publications/p583" },
    { label: "IRS: Publication 15 (Circular E), Employer's Tax Guide", url: "https://www.irs.gov/publications/p15" },
  ],
  content: {
    introduction: "Large companies run a formal month-end close with teams and deadlines. A small business needs the same idea at a smaller scale: a fixed routine, done within the first week or two of each month, that confirms the books are complete and correct. The payoff is financial statements you can make decisions from, tax estimates that aren't guesses, and a year-end that takes days instead of weeks. Use this checklist as a starting point and adjust it to your business.",
    sections: [
      {
        heading: "1. Record everything for the month",
        body: [
          "Make sure every bank and card transaction has been imported and categorized. Look for transactions sitting in an uncategorized or suspense account and clear them.",
          "Record all invoices issued and all bills received for the month, even those not yet paid, if you use accrual accounting. Record cash sales, platform payouts (net of fees, with the fees recorded as an expense) and any income received outside the bank feed.",
          "Attach receipts to expenses that need them. Our [bookkeeping setup guide](/blogs/us-small-business-bookkeeping) covers what records the IRS expects.",
        ],
      },
      {
        heading: "2. Reconcile every balance sheet account",
        body: [
          "Bank accounts: match the book balance to the month-end statement, and investigate outstanding items older than a month.",
          "Credit cards: reconcile to the statement balance as of the closing date.",
          "Loans and lines of credit: split each payment between principal and interest using the lender's statement, and match the balance.",
          "Payment processors and platforms (such as card processors or marketplaces): reconcile payouts to the processor's reports, so that gross sales, fees and refunds are each recorded correctly.",
          "Payroll liabilities: confirm that withheld and employer taxes recorded as liabilities were paid. Any balance left over after deposits signals a missed or misposted payment.",
        ],
        tip: "If a reconciliation is off by a small amount, look for transposed digits (a difference divisible by 9), a transaction recorded twice, or a deposit posted to the wrong month before making an adjustment.",
      },
      {
        heading: "3. Receivables and payables",
        body: [
          "Review the accounts receivable aging. Follow up on overdue invoices, and decide whether any are uncollectible. Under the accrual method, a bad debt can be written off when it becomes worthless; under the cash method, unpaid invoices were never income and there's nothing to deduct.",
          "Review accounts payable. Confirm the bills due in the coming weeks and that nothing was paid twice.",
        ],
      },
      {
        heading: "4. Accruals and adjustments",
        body: [
          "For businesses on the accrual method: record expenses incurred but not yet billed (such as utilities or contractor work), revenue earned but not yet invoiced, and prepaid expenses being used up (such as an annual insurance policy spread over twelve months).",
          "Record depreciation for fixed assets if you track it monthly, and inventory adjustments if you sell products. Cash-method businesses can skip most of these, but should still capitalize equipment purchases rather than expensing them by accident; the tax treatment, such as [Section 179](/blogs/us-section-179-bonus-depreciation), is decided at year-end.",
          "Record any owner draws, contributions or distributions to equity accounts, not expenses.",
        ],
      },
      {
        heading: "5. Review the reports",
        body: [
          "Run the profit and loss statement for the month and year to date, and compare it with the prior month and the same month last year. Large swings in a category usually mean a miscategorization rather than a real change.",
          "Run the balance sheet. Check that cash matches the reconciliations, that no account has an odd sign (a negative bank balance or a credit balance in receivables), and that the owner's equity accounts make sense.",
          "If your [chart of accounts](/blogs/us-small-business-chart-of-accounts) is mapped to tax return lines, this review also tells you roughly where your taxable profit stands.",
        ],
      },
      {
        heading: "6. Tax items",
        body: [
          "Payroll: confirm federal and state payroll tax deposits were made on time. Sales tax: file and pay returns due for the month, using sales recorded in the close. Contractors: make sure you have a Form W-9 for anyone you've paid, so year-end [1099-NEC](/blogs/us-1099-nec-threshold) filing isn't a scramble.",
          "Estimated tax: set aside a share of the month's profit. In the months your [quarterly estimated taxes](/blogs/us-quarterly-estimated-taxes) are due (April, June, September and January), compare year-to-date profit with what you've paid.",
        ],
      },
      {
        heading: "7. Lock the month",
        body: [
          "Most accounting software lets you set a closing date with a password, so transactions in a closed month can't be changed accidentally. Lock the month once the review is done, and save a copy of the reports.",
          "Keep the close short: for a small business with a few hundred transactions, a well-run close usually takes a few hours. If it regularly takes much longer, the problem is usually earlier in the process, such as uncategorized transactions piling up during the month.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a month-end close?",
        answer: "A routine at the end of each month to finish recording transactions, reconcile all accounts to statements, make adjustments and review the financial statements before locking the period.",
      },
      {
        question: "How long should a month-end close take for a small business?",
        answer: "Often a few hours to a couple of days, depending on transaction volume. Keeping transactions categorized during the month shortens it considerably.",
      },
      {
        question: "What accounts should be reconciled each month?",
        answer: "Every bank account, credit card, loan and line of credit, payment processor, and payroll liability account, at minimum.",
      },
      {
        question: "Do cash-basis businesses need a month-end close?",
        answer: "Yes, though it's simpler. They still need reconciliations, a review of the reports and tax checks, but can skip most accruals.",
      },
    ],
  },
};
