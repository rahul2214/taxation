import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const chartOfAccountsPost: BlogPost = {
  id: "62",
  slug: "us-small-business-chart-of-accounts",
  title: "Chart of Accounts for a Small Business: Template and Setup",
  excerpt: "Your chart of accounts is the list of categories your books use. A sample template for a US small business, a numbering system, how to map expense accounts to tax return lines, and the mistakes that make books hard to use.",
  category: "Small Business",
  tags: ["Chart of Accounts", "Bookkeeping", "Accounting Setup", "Small Business", "Template", "Schedule C"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-bookkeeping",
    "us-month-end-close-checklist",
    "us-schedule-c-guide",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Small Business Chart of Accounts: Template and Setup",
    metaDescription: "A chart of accounts template for US small businesses: account types, a numbering system, mapping expenses to tax lines, and common setup mistakes.",
    keywords: [
      "chart of accounts",
      "small business chart of accounts",
      "chart of accounts template",
      "chart of accounts numbering",
      "chart of accounts example",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Every account falls into one of five types: assets, liabilities, equity, income or expenses.",
    "A simple numbering system (1000s assets through 6000s expenses) keeps the list organized as it grows.",
    "Map expense accounts to the lines of your business tax return so year-end totals transfer directly.",
    "Keep the list short. Too many accounts make categorizing slower and reports harder to read.",
  ],
  sources: [
    { label: "IRS: Publication 583, Starting a Business and Keeping Records", url: "https://www.irs.gov/publications/p583" },
    { label: "IRS: Instructions for Schedule C", url: "https://www.irs.gov/instructions/i1040sc" },
    { label: "IRS: Instructions for Form 1120-S", url: "https://www.irs.gov/instructions/i1120s" },
  ],
  content: {
    introduction: "When you set up accounting software, it offers a default list of accounts. That list is your chart of accounts, and it shapes every report your books produce. A good one is short, matches how your business actually earns and spends, and lines up with your tax return. A bad one either lumps everything into a few vague buckets or sprawls into dozens of overlapping categories. Here's a template you can adapt and the principles behind it.",
    sections: [
      {
        heading: "The five account types",
        body: [
          "Assets: what the business owns, such as bank accounts, receivables, inventory and equipment. Liabilities: what it owes, such as credit cards, loans, payroll taxes withheld and sales tax collected. Equity: the owner's stake, including contributions, draws or distributions, and accumulated profit.",
          "Income: revenue from sales and services. Expenses: the costs of running the business, often split into cost of goods sold (direct costs of what you sell) and operating expenses.",
          "Assets, liabilities and equity make up the balance sheet. Income and expenses make up the profit and loss statement.",
        ],
      },
      {
        heading: "A numbering system",
        body: [
          "A common convention: 1000s for assets, 2000s for liabilities, 3000s for equity, 4000s for income, 5000s for cost of goods sold, and 6000s (and up) for operating expenses. Leave gaps between numbers so you can add accounts later in the right place.",
          "Numbers are optional in most small business software, but they keep the list in a logical order and make it easier to talk to your bookkeeper or tax preparer about a specific account.",
        ],
      },
      {
        heading: "Sample chart of accounts for a service business",
        body: [
          "Assets: 1000 Business checking; 1010 Savings / tax reserve; 1100 Accounts receivable; 1200 Prepaid expenses; 1500 Equipment and computers; 1510 Accumulated depreciation.",
          "Liabilities: 2000 Accounts payable; 2100 Business credit card; 2200 Payroll liabilities; 2300 Sales tax payable; 2500 Business loan.",
          "Equity: 3000 Owner contributions; 3100 Owner draws (or Shareholder distributions for an S corporation); 3900 Retained earnings.",
          "Income: 4000 Service revenue; 4100 Product sales; 4900 Refunds and discounts (contra income).",
          "Cost of goods sold (if you sell products): 5000 Materials and products; 5100 Shipping and fulfillment; 5200 Merchant and platform fees, if you treat them as direct costs.",
          "Operating expenses: 6000 Advertising and marketing; 6100 Vehicle expenses; 6150 Contract labor; 6200 Insurance; 6250 Interest expense; 6300 Legal and professional fees; 6350 Office expenses; 6400 Rent; 6450 Repairs and maintenance; 6500 Supplies; 6550 Taxes and licenses; 6600 Travel; 6650 Meals; 6700 Utilities; 6750 Phone and internet; 6800 Software and subscriptions; 6850 Bank and merchant fees; 6900 Wages; 6950 Payroll taxes; 6980 Depreciation.",
        ],
        tip: "Keep meals in its own account. Business meals are generally only 50% deductible, so mixing them with travel or entertainment forces someone to separate them at tax time.",
      },
      {
        heading: "Map accounts to your tax return",
        body: [
          "The template above mirrors the expense lines on [Schedule C](/blogs/us-schedule-c-guide): advertising, car and truck, contract labor, insurance, interest, legal and professional, office expense, rent, repairs, supplies, taxes and licenses, travel, meals, utilities and wages. Accounts like software or phone go to other expenses with a label. With that mapping, your year-end profit and loss statement can be copied onto the return almost line for line.",
          "Partnerships and S corporations report on Form 1065 and Form 1120-S, which use fewer and broader lines, but the same accounts roll up into them. For an S corporation, add a separate expense account for officer compensation, since the return reports it separately from other wages.",
          "Some items need tracking for tax reasons even if they don't need their own account for management: owner health insurance paid by an S corporation, fixed asset purchases, and payments to contractors who need a 1099.",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Too many accounts: separate accounts for each software tool or each client make reports unreadable. Use classes, tags or customers to track detail instead.",
          "Owner money in expenses: personal spending paid from the business account should go to owner draws, not to an expense account. Owner contributions aren't income.",
          "Loan payments as expenses: only the interest is an expense. The principal reduces the loan balance on the balance sheet.",
          "Equipment as supplies: computers and machinery are assets, even if you'll deduct them in full for tax. Recording them as assets keeps a record of what you own and when you bought it.",
          "Changing accounts mid-year: renaming or merging accounts after transactions are posted makes year-over-year comparisons unreliable. Make structural changes at the start of a year.",
        ],
      },
      {
        heading: "Putting it to work",
        body: [
          "Once the chart is set, the monthly routine in our [month-end close checklist](/blogs/us-month-end-close-checklist) keeps it clean, and our [bookkeeping setup guide](/blogs/us-small-business-bookkeeping) covers the rest of the system: bank accounts, methods, records and retention.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a chart of accounts?",
        answer: "The list of all accounts a business uses to categorize its transactions, organized into assets, liabilities, equity, income and expenses.",
      },
      {
        question: "How many accounts should a small business have?",
        answer: "There's no set number, but most small service businesses work well with roughly 30 to 60 accounts. Use tags or classes for extra detail rather than adding accounts.",
      },
      {
        question: "How should a chart of accounts be numbered?",
        answer: "A common system is 1000s for assets, 2000s for liabilities, 3000s for equity, 4000s for income, 5000s for cost of goods sold and 6000s for operating expenses, with gaps left for new accounts.",
      },
      {
        question: "Should my chart of accounts match my tax return?",
        answer: "It helps a lot. Mapping expense accounts to the lines of Schedule C, Form 1065 or Form 1120-S lets you move year-end totals onto the return with little rework.",
      },
    ],
  },
};
