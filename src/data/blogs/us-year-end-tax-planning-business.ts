import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const yearEndTaxPlanningBusinessPost: BlogPost = {
  id: "104",
  slug: "us-year-end-tax-planning-business",
  title: "Year-End Tax Planning for Small Business Owners",
  excerpt: "The December moves that lower a small business's 2026 taxes: timing income and expenses, equipment purchases under Section 179 and bonus depreciation, owner salary and health insurance, retirement plans, PTET payments, and the January filing deadlines.",
  category: "Small Business",
  tags: ["Year-End Tax Planning", "Small Business", "Section 179", "Bonus Depreciation", "Retirement Plans", "S Corporation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-section-179-bonus-depreciation",
    "us-qbi-deduction-199a",
    "us-ptet-election",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Year-End Tax Planning for Small Business Owners (2026)",
    metaDescription: "Year-end tax moves for small businesses in 2026: income and expense timing, Section 179, owner pay, retirement plans, PTET payments and January deadlines.",
    keywords: [
      "year end tax planning small business",
      "small business year end tax moves",
      "section 179 before year end",
      "s corp year end checklist",
      "business tax planning 2026",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Cash-method businesses can shift income and deductions between years by timing invoices and payments, within limits.",
    "Equipment placed in service by December 31 can be fully expensed for 2026 under Section 179 (up to $2,560,000) or 100% bonus depreciation.",
    "S corporation owners need their reasonable salary and health insurance through payroll and on the W-2 before year-end.",
    "Pass-through entity tax payments must generally be made by December 31 to be deducted for 2026 in states with a PTET.",
  ],
  sources: [
    { label: "IRS: Publication 946, How to Depreciate Property", url: "https://www.irs.gov/publications/p946" },
    { label: "IRS: Publication 560, Retirement Plans for Small Business", url: "https://www.irs.gov/publications/p560" },
    { label: "IRS: Publication 334, Tax Guide for Small Business", url: "https://www.irs.gov/publications/p334" },
  ],
  content: {
    introduction: "For business owners, the end of the year is the last chance to shape the 2026 return. Some moves shift income between years, some create deductions, and some are compliance items that cost money if missed. Run through this list with your year-to-date profit and loss in hand, and ideally with your tax preparer, before the holidays take over.",
    sections: [
      {
        heading: "1. Know where profit stands",
        body: [
          "Close the books through November and project December. You can't plan without a reasonably accurate profit figure; our [month-end close checklist](/blogs/us-month-end-close-checklist) helps.",
          "Compare this year's expected income with next year's. If 2027 should be a higher-income year, accelerating income into 2026 might help; usually the reverse applies.",
        ],
      },
      {
        heading: "2. Timing income and expenses",
        body: [
          "On the [cash method](/blogs/us-cash-vs-accrual-accounting), deferring December invoices until January moves income into next year, and paying January bills in December moves deductions into this year. You can't refuse or hold a payment that's available to you, and prepaying expenses that cover more than about 12 months generally doesn't work.",
          "Accrual-method businesses can deduct year-end bonuses paid within two and a half months after year-end, if the liability is fixed by December 31 (not for owners of S corporations or many related parties).",
          "Review receivables for bad debts that can be written off (accrual method only), and count inventory at year-end.",
        ],
      },
      {
        heading: "3. Equipment and vehicles",
        body: [
          "Equipment, computers, furniture and qualifying vehicles placed in service by December 31 can be expensed for 2026 using Section 179 (up to $2,560,000, phasing out above $4,090,000 of purchases) or 100% bonus depreciation, which is permanent for property acquired after January 19, 2025. Ordering isn't enough; the asset must be in service. See [Section 179 and bonus depreciation](/blogs/us-section-179-bonus-depreciation).",
          "Heavy SUVs over 6,000 pounds have a separate, lower Section 179 cap, but bonus depreciation can still apply; see our [business vehicle guide](/blogs/us-business-vehicle-deduction).",
          "A big write-off in a loss year may not help: losses above the 2026 excess business loss threshold ($256,000, or $512,000 joint) carry forward. Our [net operating loss guide](/blogs/us-net-operating-loss) explains.",
        ],
      },
      {
        heading: "4. Owner pay and benefits",
        body: [
          "S corporation owners: make sure your [reasonable salary](/blogs/us-s-corp-reasonable-salary) has gone through payroll and that health insurance premiums paid by the company are added to your W-2 before the final payroll.",
          "Reimburse home office, mileage and phone costs under an [accountable plan](/blogs/us-accountable-plan) before December 31, with expense reports.",
          "Retirement: a solo 401(k) or SEP can shelter large amounts. A SEP can be opened and funded by the return's due date; 401(k) rules for new plans and employee deferrals have their own deadlines, so check them now. A new plan may also qualify for [startup tax credits](/blogs/us-small-business-tax-credits).",
        ],
        tip: "Model the QBI deduction before deciding on year-end salary, retirement contributions and equipment purchases. Each of these changes qualified business income or taxable income, and with the wider 2026 phase-in range, the interaction can be worth thousands.",
      },
      {
        heading: "5. State taxes and PTET",
        body: [
          "If your state offers a pass-through entity tax election, payments generally must be made by December 31 to be deducted by the entity on the 2026 return, which lets owners get around the personal SALT cap. See our [PTET guide](/blogs/us-ptet-election).",
          "Check sales tax nexus in states where your sales grew this year; see our [nexus guide](/blogs/us-sales-tax-nexus-online-sellers).",
        ],
      },
      {
        heading: "6. January compliance",
        body: [
          "Collect W-9s now from every contractor you paid $2,000 or more in 2026, so [1099-NECs](/blogs/us-1099-nec-threshold) can go out by February 1, 2027 (January 31 falls on a Sunday). W-2s and Form W-3 are due by the same date.",
          "Fourth-quarter 941 and annual 940 are due in early February; owners' fourth estimated tax payment is due January 15, 2027.",
          "Individual planning is covered in our [year-end checklist for individuals](/blogs/us-year-end-tax-planning-individuals).",
        ],
      },
    ],
    faq: [
      {
        question: "Should I buy equipment before year-end to save taxes?",
        answer: "If you need it anyway, equipment placed in service by December 31 can usually be fully deducted for 2026. Buying something you don't need just for a deduction still costs more than the tax saved.",
      },
      {
        question: "Can I prepay expenses to get a deduction this year?",
        answer: "Cash-method businesses can generally deduct expenses paid in December, but prepaying costs that extend well beyond 12 months doesn't create a current deduction.",
      },
      {
        question: "When must PTET payments be made?",
        answer: "Generally by December 31 for the entity to deduct them for 2026, though states set their own payment rules and deadlines.",
      },
      {
        question: "When are 1099-NEC and W-2 forms due for 2026?",
        answer: "February 1, 2027, because January 31, 2027 falls on a Sunday.",
      },
    ],
  },
};
