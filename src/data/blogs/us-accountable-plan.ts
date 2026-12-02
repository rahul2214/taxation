import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const accountablePlanPost: BlogPost = {
  id: "83",
  slug: "us-accountable-plan",
  title: "Accountable Plans: Reimbursing Owners Tax-Free",
  excerpt: "An accountable plan lets an S or C corporation reimburse employees and owners for business expenses tax-free, including home office, mileage and phone costs. The three IRS requirements, what you can reimburse, and how to set one up.",
  category: "Small Business",
  tags: ["Accountable Plan", "Expense Reimbursement", "S Corporation", "Home Office", "Mileage", "Tax Planning"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-tax-free-fringe-benefits",
    "us-home-office-deduction",
    "us-s-corp-owner-payroll",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Accountable Plans: Reimbursing S Corp Owners Tax-Free",
    metaDescription: "How an accountable plan lets a corporation reimburse owners tax-free for home office, mileage and phone costs: the three IRS rules and how to set one up.",
    keywords: [
      "accountable plan",
      "accountable plan s corp",
      "s corp home office reimbursement",
      "accountable plan requirements",
      "reimburse employee expenses tax free",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Under an accountable plan, reimbursements of business expenses are not wages: the company deducts them and the employee or owner pays no tax on them.",
    "The plan must meet three tests: a business connection, substantiation within a reasonable time, and return of any excess advance.",
    "It's especially useful for S corporation owners, who can't deduct unreimbursed business expenses themselves, for example home office, mileage and phone costs.",
    "Reimbursements that don't meet the rules fall under a nonaccountable plan and are taxable wages.",
  ],
  sources: [
    { label: "IRS: Publication 15 (Circular E), accountable plans", url: "https://www.irs.gov/publications/p15" },
    { label: "IRS: Publication 463, Travel, Gift, and Car Expenses", url: "https://www.irs.gov/publications/p463" },
    { label: "IRS: Publication 587, Business Use of Your Home", url: "https://www.irs.gov/publications/p587" },
  ],
  content: {
    introduction: "When an employee pays a business expense out of pocket, they can't deduct it on their own federal return; that deduction no longer exists. The fix is for the employer to reimburse them, and an accountable plan is what makes that reimbursement tax-free. This matters most for owners of S corporations and C corporations, who are employees of their own companies and often pay business costs personally, from a home office to mileage in their own car.",
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Unreimbursed employee business expenses are not deductible on a federal return, and the 2025 tax law made that permanent. So an S corp owner who pays for their home office, phone and business mileage personally gets no deduction at all.",
          "If the corporation reimburses those costs under an accountable plan, the corporation deducts them, and the reimbursement isn't income to the owner and isn't subject to payroll tax. If the corporation simply pays the owner extra salary to cover them, it's taxable wages with payroll taxes.",
          "Sole proprietors and single-member LLC owners don't need an accountable plan; they deduct business expenses directly on Schedule C. Partners have their own rules for unreimbursed partnership expenses.",
        ],
      },
      {
        heading: "The three requirements",
        body: [
          "Business connection: the expenses must be deductible business expenses paid or incurred while performing services as an employee.",
          "Substantiation: the employee must account for the expenses to the employer within a reasonable period, with the amount, date, place and business purpose, and receipts where required. The IRS treats 60 days after the expense as a reasonable period under a fixed-date safe harbor.",
          "Return of excess: any advance or reimbursement beyond the substantiated expenses must be returned within a reasonable period (120 days under the same safe harbor).",
          "If the arrangement fails any test, payments under it are treated as paid under a nonaccountable plan: taxable wages, reported on the W-2 and subject to withholding.",
        ],
      },
      {
        heading: "What owners commonly reimburse",
        body: [
          "Home office: the business share of rent or mortgage interest, utilities, insurance, repairs and property tax for space used regularly and exclusively for the business, calculated as in our [home office deduction guide](/blogs/us-home-office-deduction). The S corporation reimburses that amount; the owner doesn't claim a home office deduction personally.",
          "Vehicle: business mileage in a personally owned car at the IRS standard mileage rate (72.5 cents a mile for January to June 2026 and 76 cents from July 1), supported by a mileage log.",
          "Phone and internet: the business-use portion of a personal plan.",
          "Travel, meals and supplies: business travel, business meals (the company's deduction is generally limited to 50%) and supplies or equipment paid with a personal card. Per diem allowances at or below federal rates are treated as substantiated for amount if time, place and purpose are documented.",
        ],
        tip: "Reimburse home office and phone costs monthly or quarterly with a simple expense report, rather than one large payment at year-end. Regular, documented reimbursements are far easier to defend.",
      },
      {
        heading: "Setting one up",
        body: [
          "1. Adopt a written plan by board or member resolution, stating the three requirements, what expenses are covered, and the deadlines for submitting reports and returning excess amounts.",
          "2. Use an expense report: date, amount, business purpose, and receipts or logs attached.",
          "3. Reimburse from the business account and record the payments as business expenses (not wages or distributions).",
          "4. Keep reports and receipts with the company's records, as you would for any deduction.",
          "Reimbursements under the plan don't appear on the W-2. For S corp owners, they're also separate from salary and distributions, which keeps the [reasonable salary](/blogs/us-s-corp-reasonable-salary) and distribution picture clean.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        body: [
          "Reimbursing without documentation, or on estimates. Paying fixed monthly allowances without requiring substantiation (those are taxable unless they're per diem or mileage allowances at or below federal rates). Reimbursing personal expenses. And having the corporation reimburse an expense that the owner also deducts elsewhere.",
          "For benefits beyond expense reimbursement, such as health coverage and commuter benefits, see our [tax-free fringe benefits guide](/blogs/us-tax-free-fringe-benefits).",
        ],
      },
    ],
    faq: [
      {
        question: "What is an accountable plan?",
        answer: "A reimbursement arrangement that meets IRS requirements so payments for employees' business expenses are not taxable wages and are deductible by the employer.",
      },
      {
        question: "What are the requirements for an accountable plan?",
        answer: "The expenses must have a business connection, be substantiated within a reasonable period, and any excess reimbursement must be returned within a reasonable period.",
      },
      {
        question: "Can an S corp reimburse the owner's home office?",
        answer: "Yes, under an accountable plan. The corporation deducts the business share of home costs it reimburses, and the reimbursement isn't taxable to the owner.",
      },
      {
        question: "Does a sole proprietor need an accountable plan?",
        answer: "No. Sole proprietors and single-member LLC owners deduct business expenses directly on Schedule C.",
      },
    ],
  },
};
