import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const smallBusinessTaxGuidePost: BlogPost = {
  id: "18",
  slug: "us-small-business-tax-guide",
  title: "Small Business Taxes in the US: Entity Types, Returns and Deadlines (2027 Guide)",
  excerpt: "How US small businesses are taxed: what each entity type files, the taxes you owe beyond income tax, the 2026 deductions and depreciation rules, estimated payments and the 2027 deadlines.",
  category: "Small Business",
  tags: ["Small Business Taxes", "LLC", "S Corp", "Self-Employment Tax", "QBI Deduction", "Business Tax Return"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "11 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-llc-taxation-guide",
    "us-business-tax-deadlines",
    "llc-vs-scorp-tax-savings-guide",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Small Business Taxes: Entities, Returns & Deadlines (2027)",
    metaDescription: "How US small businesses are taxed: returns by entity type, self-employment and payroll tax, 2026 QBI and depreciation rules, estimated taxes and deadlines.",
    keywords: [
      "small business taxes",
      "small business tax return",
      "how are small businesses taxed",
      "business tax filing",
      "pass-through taxation",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Most small businesses are pass-throughs: the profit is taxed on the owners' personal returns, not at the business level.",
    "Self-employment tax is 15.3% on the first $184,500 of 2026 net earnings and 2.9% above that, on top of income tax.",
    "The 20% qualified business income (QBI) deduction is now permanent; for 2026 the full deduction applies below $201,750 of taxable income ($403,500 joint).",
    "100% bonus depreciation is permanent for property acquired after January 19, 2025, and the 2026 Section 179 limit is $2,560,000.",
  ],
  sources: [
    { label: "IRS: Business structures", url: "https://www.irs.gov/businesses/small-businesses-self-employed/business-structures" },
    { label: "SSA: Contribution and benefit base (2026 wage base)", url: "https://www.ssa.gov/oact/cola/cbb.html" },
    { label: "IRS Revenue Procedure 2025-32 (2026 thresholds)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS Publication 583: Starting a Business and Keeping Records", url: "https://www.irs.gov/publications/p583" },
  ],
  content: {
    introduction: "US business tax starts with one question: how is your business classified for federal tax? The answer decides which return you file, when it is due, who pays the tax and how much self-employment or payroll tax applies. This guide covers the main entity types, every tax a small business typically owes, the 2026 rules that matter most, and links to a deeper article for each step.",
    sections: [
      {
        heading: "How each business type is taxed",
        body: [
          "Sole proprietorships and single-member LLCs are disregarded for income tax by default. Profit goes on Schedule C of the owner's Form 1040 and is subject to income tax and self-employment tax. Partnerships and multi-member LLCs file [Form 1065](/blogs/us-form-1065-partnership-return), an information return; the business pays no federal income tax itself and gives each owner a Schedule K-1 showing their share of profit.",
          "S corporations, including LLCs that elect S status, file Form 1120-S. They are also pass-throughs, but owners who work in the business must be paid a reasonable salary through payroll, and profit above that is not subject to self-employment tax. C corporations file Form 1120 and pay a flat 21% federal corporate tax; dividends paid to owners are taxed again on their personal returns.",
          "An LLC can be taxed as any of these. See [how an LLC is taxed](/blogs/us-llc-taxation-guide) and [LLC vs S corp](/blogs/llc-vs-scorp-tax-savings-guide) for choosing between them.",
        ],
      },
      {
        heading: "The taxes a small business owes",
        body: [
          "Income tax: at the owner's individual rates for pass-throughs, or 21% for C corporations. Self-employment tax: 12.4% Social Security tax on the first $184,500 of 2026 net earnings plus 2.9% Medicare tax on all of it, for sole proprietors and partners. Owners can deduct half of it, and an extra 0.9% Medicare tax applies to higher earners.",
          "Payroll taxes, once you have employees (including yourself in an S corporation): withheld income tax, Social Security and Medicare from wages, the employer's matching share, and federal and state unemployment taxes. These are reported quarterly on Form 941 and annually on Form 940 and W-2s.",
          "State and local taxes: state income or franchise taxes, which can apply even to LLCs that pay no federal tax, sales tax if you sell taxable goods or services, and sometimes local business or gross receipts taxes.",
        ],
        tip: "Sole proprietors who are surprised by their first tax bill have almost always forgotten the 15.3% self-employment tax. Set aside a share of every payment you receive, not just a share for income tax.",
      },
      {
        heading: "Deductions and the 2026 rules worth knowing",
        body: [
          "A business can deduct ordinary and necessary expenses: rent, software, contractors, advertising, insurance, professional fees, business travel, 50% of business meals and more. See our [small business deductions checklist](/blogs/top-10-small-business-tax-deductions-checklist). Costs incurred before the business opens follow separate [startup cost rules](/blogs/us-startup-costs-deduction), and a new business should start with an [EIN and tax setup](/blogs/us-ein-business-tax-setup).",
          "Qualified business income deduction: owners of pass-throughs can deduct up to 20% of qualified business income. The One Big Beautiful Bill Act made it permanent. For 2026 the full deduction applies below $201,750 of taxable income ($403,500 for joint filers); above that, limits based on wages, property and the type of business phase in. From 2026 there is also a $400 minimum deduction for owners with at least $1,000 of qualified business income from an active business.",
          "Equipment: 100% bonus depreciation is permanent for qualifying property acquired and placed in service after January 19, 2025, and the Section 179 expensing limit for 2026 is $2,560,000, phasing out above $4,090,000 of purchases. Most small businesses can write off equipment, computers and furniture in the year they buy them.",
        ],
      },
      {
        heading: "Estimated taxes and payroll deposits",
        body: [
          "No one withholds tax from business profit, so owners pay estimated tax four times a year. For 2027 the dates are April 15, June 15 and September 15, 2027, and mid-January 2028. You generally avoid an underpayment penalty by paying at least 100% of last year's tax (110% if your adjusted gross income was over $150,000) or 90% of this year's.",
          "Employers deposit withheld and payroll taxes on a monthly or semiweekly schedule through the Electronic Federal Tax Payment System (EFTPS). Late deposits are penalized quickly, and unpaid withheld taxes can become the owner's personal liability.",
        ],
      },
      {
        heading: "Information returns and records",
        body: [
          "If you pay contractors, collect a [Form W-9](/blogs/us-form-w9-backup-withholding) before paying them, and file Form 1099-NEC for anyone you paid $2,000 or more in 2026 (the threshold was $600 before). See [the new 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
          "Keep receipts, invoices, bank statements, mileage logs and payroll records for at least three years after you file, and longer for assets (until three years after you sell them) and payroll (four years). Separate business and personal bank accounts make every return, and any audit, much easier. Our [small business bookkeeping guide](/blogs/us-small-business-bookkeeping) covers the setup.",
          "One filing you may no longer need: under FinCEN's 2026 final rule, companies created in the United States are exempt from beneficial ownership information (BOI) reporting. Foreign companies registered to do business in the US still have to report.",
        ],
      },
      {
        heading: "Your 2027 filing calendar",
        body: [
          "For calendar-year businesses filing 2026 returns: W-2s and 1099-NECs by February 1, 2027; S corporation and partnership returns by March 15, 2027; C corporation and individual returns (including Schedule C) by April 15, 2027. Extensions with Form 7004 or Form 4868 add six months to file, but not to pay.",
          "See the full month-by-month list in [business tax deadlines 2027](/blogs/us-business-tax-deadlines) and how to extend in our [Form 7004 guide](/blogs/us-form-7004-business-extension).",
        ],
      },
    ],
    faq: [
      {
        question: "How are small businesses taxed in the US?",
        answer: "Most are pass-throughs: sole proprietorships, partnerships, LLCs and S corporations pass their profit to the owners, who pay tax on their personal returns. C corporations pay a 21% corporate tax, and dividends are taxed again when paid to owners.",
      },
      {
        question: "What tax return does a small business file?",
        answer: "Schedule C with Form 1040 for sole proprietors and single-member LLCs, Form 1065 for partnerships and multi-member LLCs, Form 1120-S for S corporations and Form 1120 for C corporations.",
      },
      {
        question: "How much should a small business set aside for taxes?",
        answer: "It depends on your profit, state and entity, but sole proprietors need to cover income tax plus 15.3% self-employment tax. Many set aside 25% to 35% of profit and adjust once their first return shows their real rate.",
      },
      {
        question: "Do small businesses still have to file BOI reports?",
        answer: "Not if they were created in the United States. FinCEN's final rule exempts domestic companies and their US owners. Foreign companies registered to do business in the US must still report.",
      },
    ],
  },
};
