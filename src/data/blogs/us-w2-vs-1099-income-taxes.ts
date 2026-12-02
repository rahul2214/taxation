import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const w2Vs1099IncomePost: BlogPost = {
  id: "46",
  slug: "us-w2-vs-1099-income-taxes",
  title: "W-2 vs 1099 Income: How Each Is Taxed and What You Need to File",
  excerpt: "W-2 employees have taxes withheld and share payroll tax with their employer; 1099 contractors pay it all themselves but can deduct business costs. How each is taxed, a side-by-side example, what changes when you have both, and what to do if you were misclassified.",
  category: "IRS Updates",
  tags: ["W-2", "1099", "Independent Contractor", "Employee vs Contractor", "Self-Employment Tax", "Worker Classification"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-self-employment-tax",
    "us-1099-nec-threshold",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "W-2 vs 1099: How Each Is Taxed and What to File",
    metaDescription: "W-2 vs 1099 income: withholding, payroll and self-employment tax, deductions, a side-by-side example, having both, and what to do if misclassified.",
    keywords: [
      "w2 vs 1099",
      "1099 vs w2 taxes",
      "independent contractor vs employee",
      "1099 income tax",
      "misclassified as 1099",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "W-2 employees have income tax withheld and pay 7.65% Social Security and Medicare; the employer pays another 7.65%.",
    "1099 contractors have nothing withheld, pay the full 15.3% as self-employment tax and make quarterly estimated payments.",
    "Contractors can deduct business expenses on Schedule C; employees can't deduct unreimbursed job expenses on their federal return.",
    "Whether you're an employee or contractor depends on how the work is controlled, not on which form you receive.",
  ],
  sources: [
    { label: "IRS: Independent contractor (self-employed) or employee?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee" },
    { label: "IRS: About Form 8919, Uncollected Social Security and Medicare Tax on Wages", url: "https://www.irs.gov/forms-pubs/about-form-8919" },
    { label: "IRS: About Form SS-8", url: "https://www.irs.gov/forms-pubs/about-form-ss-8" },
    { label: "SSA: 2026 contribution and benefit base", url: "https://www.ssa.gov/oact/cola/cbb.html" },
  ],
  content: {
    introduction: "A W-2 shows wages from an employer; a 1099-NEC (or 1099-K) shows payments to you as an independent contractor. Both are taxable income on the same Form 1040, but they're taxed differently, paid differently and come with different paperwork. If you're weighing a job offer against contract work, or you have both, here's what actually changes.",
    sections: [
      {
        heading: "How W-2 income is taxed",
        body: [
          "Your employer withholds federal income tax (based on your Form W-4), state income tax where applicable, and your share of payroll taxes: 6.2% Social Security on wages up to $184,500 in 2026 and 1.45% Medicare on all wages. The employer pays a matching 7.65% on top, which never appears on your pay stub.",
          "At tax time, you report your W-2 wages on Form 1040, line 1, and the withholding usually covers most or all of your tax. Unreimbursed job expenses, such as tools or a home office, aren't deductible on your federal return; that rule is now permanent.",
        ],
      },
      {
        heading: "How 1099 income is taxed",
        body: [
          "Nothing is withheld. You report income and expenses on Schedule C, and pay income tax plus 15.3% self-employment tax (both halves of Social Security and Medicare) on 92.35% of the net profit. Half of the self-employment tax is deductible. See [self-employment tax explained](/blogs/us-self-employment-tax).",
          "Because nothing is withheld, you pay estimated tax quarterly if you'll owe $1,000 or more. In return, you can deduct ordinary and necessary business expenses, use the 20% QBI deduction and set up a SEP IRA or solo 401(k). Clients only issue a 1099-NEC once they pay you $2,000 or more in 2026, but all income is taxable; see [the 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
        ],
      },
      {
        heading: "Side-by-side example",
        body: [
          "W-2 employee on a $90,000 salary: pays $6,885 in Social Security and Medicare (7.65%); the employer pays another $6,885. Income tax is withheld throughout the year.",
          "Contractor billing $90,000 with $10,000 of business expenses: net profit $80,000. Self-employment tax is about $11,304 ($80,000 x 92.35% x 15.3%), half of which (about $5,652) is deductible for income tax. Income tax is due quarterly.",
          "So a contract rate needs to be meaningfully higher than a salary to come out even, typically enough to cover the extra payroll tax, health insurance, retirement contributions, unpaid time off and the business costs an employer would otherwise cover.",
        ],
        tip: "When comparing a contract offer with a salary, add up what the employer would have paid on top of the salary (its 7.65% payroll tax, health insurance, retirement match and paid leave) and your expected business costs. The contract rate needs to cover all of it to come out even.",
      },
      {
        heading: "If you have both",
        body: [
          "Many people have a W-2 job and 1099 side income. Your wages count toward the $184,500 Social Security wage base first, so high earners may pay only the 2.9% Medicare part of self-employment tax on side income.",
          "Rather than make quarterly payments, you can increase withholding from your job with a new Form W-4 to cover the tax on your side income. Withholding counts as paid evenly through the year, which helps avoid the underpayment penalty; see [quarterly estimated taxes](/blogs/us-quarterly-estimated-taxes).",
        ],
      },
      {
        heading: "Employee or contractor: who decides?",
        body: [
          "The label in your contract doesn't settle it. The IRS looks at behavioral control (does the company control how the work is done?), financial control (who pays expenses, can you make a profit or loss, do you work for others?) and the relationship (benefits, permanence, whether the work is a key part of the business).",
          "If you think you were wrongly treated as a contractor, you can ask the IRS to decide using Form SS-8, and report your share of Social Security and Medicare as an employee on Form 8919 rather than paying the full self-employment tax. States, especially California, may apply stricter tests of their own. Our [worker classification guide](/blogs/us-worker-classification) explains the tests from the business side.",
        ],
      },
    ],
    faq: [
      {
        question: "Is it better to be W-2 or 1099?",
        answer: "It depends. W-2 employees have tax withheld, the employer pays half of payroll tax and often provides benefits. 1099 contractors pay all of it themselves but can deduct business expenses and choose their own retirement plans. Compare the rates after taxes and benefits.",
      },
      {
        question: "Do I pay more tax on 1099 income?",
        answer: "Usually more payroll-type tax, because you pay both halves of Social Security and Medicare (15.3% instead of 7.65%). Business deductions, the QBI deduction and half of self-employment tax being deductible offset part of it.",
      },
      {
        question: "Can I have both W-2 and 1099 income?",
        answer: "Yes. You report both on the same Form 1040: wages on line 1 and contractor income on Schedule C. You can cover tax on the side income through estimated payments or higher withholding at your job.",
      },
      {
        question: "What if my employer pays me on a 1099 but treats me like an employee?",
        answer: "You may be misclassified. You can ask the IRS for a determination on Form SS-8 and use Form 8919 to pay only the employee share of Social Security and Medicare on those wages.",
      },
    ],
  },
};
