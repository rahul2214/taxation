import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const smallBusinessBookkeepingPost: BlogPost = {
  id: "58",
  slug: "us-small-business-bookkeeping",
  title: "Bookkeeping for Small Businesses: Setup Guide and Monthly Checklist",
  excerpt: "Good books make tax time quick and keep deductions defensible. How to set up bookkeeping for a small business, choose a method, what records the IRS expects you to keep and for how long, plus a simple monthly routine.",
  category: "Small Business",
  tags: ["Bookkeeping", "Small Business", "Recordkeeping", "Cash vs Accrual", "Receipts", "Monthly Checklist"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-chart-of-accounts",
    "us-month-end-close-checklist",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Small Business Bookkeeping: Setup and Monthly Checklist",
    metaDescription: "Set up small business bookkeeping: separate accounts, cash vs accrual, software, IRS record-retention rules and a monthly checklist for easy tax time.",
    keywords: [
      "small business bookkeeping",
      "bookkeeping for small business",
      "how to do bookkeeping",
      "small business recordkeeping irs",
      "bookkeeping checklist",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Start with a separate business bank account and card. Mixing personal and business spending is the root of most bookkeeping problems.",
    "Most small businesses can use the cash method; inventory-heavy or larger businesses may need accrual.",
    "The IRS expects records that support every income and deduction figure. Keep them at least three years, four for employment taxes, and longer in some cases.",
    "A short monthly routine (categorize, reconcile, review) is far cheaper than a year-end cleanup.",
  ],
  sources: [
    { label: "IRS: Recordkeeping for small businesses", url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
    { label: "IRS: How long should I keep records?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" },
    { label: "IRS: Publication 583, Starting a Business and Keeping Records", url: "https://www.irs.gov/publications/p583" },
  ],
  content: {
    introduction: "Bookkeeping is the unglamorous habit that decides how smoothly tax season goes. With clean books, your return is mostly a matter of moving totals onto forms, and every deduction has a record behind it if the IRS asks. Without them, you pay someone to reconstruct the year, and often miss deductions in the process. Here's how to set up books for a small business and keep them current with an hour or two a month.",
    sections: [
      {
        heading: "Step 1: Separate business and personal money",
        body: [
          "Open a business checking account and use a dedicated card for business expenses. For an LLC or corporation this is also part of keeping liability protection intact; for a sole proprietor it simply makes the books possible.",
          "Pay yourself by transfer from the business account (an owner's draw or distribution, or payroll if you're an S corporation employee) rather than spending business money on personal items. When a personal expense slips through, record it as a draw rather than deleting it.",
        ],
      },
      {
        heading: "Step 2: Choose a method and software",
        body: [
          "Cash method: income is recorded when received and expenses when paid. It's simpler and is used by most service businesses and freelancers.",
          "Accrual method: income is recorded when earned and expenses when incurred, regardless of payment. It gives a truer picture of profit for businesses with significant receivables, payables or inventory, and is required for some larger businesses. Most small businesses below the IRS gross-receipts test may use the cash method; check with your tax preparer if you hold inventory. Our [cash vs accrual guide](/blogs/us-cash-vs-accrual-accounting) compares the two in detail.",
          "Software: a cloud accounting package that connects to your bank and card feeds handles most of the data entry. A spreadsheet can work for a very small business with few transactions, but bank feeds and receipt capture save time quickly.",
        ],
      },
      {
        heading: "Step 3: Set up your accounts",
        body: [
          "Your chart of accounts is the list of categories every transaction is sorted into: assets, liabilities, equity, income and expenses. Keep it simple and map expense categories to the lines of your tax return, so year-end totals transfer directly. Our [chart of accounts guide](/blogs/us-small-business-chart-of-accounts) includes a starter template.",
          "Set up the opening balances of your bank accounts, any loans and the owner's starting investment so that the balance sheet is right from day one.",
        ],
      },
      {
        heading: "What records the IRS expects",
        body: [
          "Income: invoices, sales records, deposit records, and Forms 1099-NEC and 1099-K you receive. Expenses: receipts, invoices, canceled checks or card statements showing what was bought, from whom, when and for how much. Assets: purchase records for equipment and vehicles, including date placed in service and cost, for depreciation.",
          "Certain expenses need more. Vehicle use needs a mileage log; travel and meals need the business purpose and who attended. Payments of $2,000 or more to a contractor in 2026 need a Form W-9 on file and a [Form 1099-NEC](/blogs/us-1099-nec-threshold).",
          "How long to keep them: generally three years from the date you file the return, four years for employment tax records, six years if income was underreported by more than 25%, and seven years for a bad-debt or worthless-securities deduction. Asset records should be kept until the period for the year you dispose of the asset runs out.",
        ],
        tip: "Snap photos of receipts as you go and attach them to the transaction in your software. Card statements alone show the amount and vendor but not what you bought or why.",
      },
      {
        heading: "The monthly checklist",
        body: [
          "1. Categorize every bank and card transaction from the month. 2. Attach or file receipts for anything over a small threshold you set. 3. Reconcile each bank, card and loan account to its statement. 4. Record invoices sent and bills received, and follow up on anything overdue. 5. Record payroll and check that payroll tax deposits were made. 6. Review the profit and loss statement against last month and look into anything unusual. 7. Set aside money for taxes, and in April, June, September and January check your [quarterly estimated payments](/blogs/us-quarterly-estimated-taxes).",
          "For a more detailed routine with reconciliations and accruals, see our [month-end close checklist](/blogs/us-month-end-close-checklist).",
        ],
      },
      {
        heading: "Year-end and tax time",
        body: [
          "At year-end, confirm that every account is reconciled through December 31, review fixed-asset purchases for depreciation or [Section 179](/blogs/us-section-179-bonus-depreciation) treatment, issue 1099s and W-2s by January 31, and produce a final profit and loss statement and balance sheet.",
          "Those reports, plus your asset list and loan statements, are what your tax preparer needs. Clean books also make it easier to spot deductions you'd otherwise miss; our [small business deductions checklist](/blogs/top-10-small-business-tax-deductions-checklist) is a good review list.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need a separate bank account for my small business?",
        answer: "It isn't legally required for a sole proprietor, but it's strongly recommended, and for an LLC or corporation it helps preserve liability protection. It also makes bookkeeping and IRS substantiation far easier.",
      },
      {
        question: "How long should a small business keep records for the IRS?",
        answer: "Generally three years after filing, four years for employment tax records, six years if income was underreported by more than 25%, and seven years for bad-debt or worthless-securities deductions.",
      },
      {
        question: "Should I use cash or accrual accounting?",
        answer: "Most small service businesses use the cash method because it's simpler. Businesses with inventory or larger receivables may need or benefit from accrual. Your tax preparer can confirm which you're allowed to use.",
      },
      {
        question: "How often should I do bookkeeping?",
        answer: "At least monthly. Categorizing and reconciling every month takes a fraction of the time of a year-end cleanup and keeps tax estimates accurate.",
      },
    ],
  },
};
