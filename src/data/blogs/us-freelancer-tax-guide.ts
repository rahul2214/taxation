import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const freelancerTaxGuidePost: BlogPost = {
  id: "20",
  slug: "us-freelancer-tax-guide",
  title: "Freelancer Taxes in the US: The Complete Guide for the Self-Employed",
  excerpt: "Self-employment tax, Schedule C, quarterly estimated payments, 1099s, deductions and retirement plans: what every US freelancer, independent contractor and gig worker needs to know for 2026 and 2027.",
  category: "Small Business",
  tags: ["Self-Employed", "Freelancer Taxes", "Independent Contractor", "Self-Employment Tax", "Estimated Taxes", "Schedule C"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "10 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "us-gig-worker-taxes",
    "us-1099-nec-threshold",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Self-Employed Taxes: The Complete Freelancer Guide (2026)",
    metaDescription: "How freelancers are taxed: 15.3% self-employment tax, Schedule C, quarterly estimates, 1099s, the QBI deduction and SEP or solo 401(k) limits for 2026.",
    keywords: [
      "self employed taxes",
      "freelancer taxes",
      "independent contractor taxes",
      "1099 taxes",
      "quarterly estimated taxes",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Net self-employment earnings of $400 or more mean you must file and pay 15.3% self-employment tax (12.4% Social Security up to $184,500 in 2026, plus 2.9% Medicare).",
    "No one withholds for you, so pay quarterly estimated tax. For 2027: April 15, June 15, September 15 and mid-January 2028.",
    "Report all income, even without a 1099. From 2026 clients only issue a 1099-NEC at $2,000 or more.",
    "Deductions, the 20% QBI deduction and a SEP IRA or solo 401(k) (up to $72,000 for 2026) are the main ways to cut the bill.",
  ],
  sources: [
    { label: "IRS: Self-employed individuals tax center", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center" },
    { label: "IRS: Self-employment tax (Social Security and Medicare taxes)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" },
    { label: "SSA: 2026 contribution and benefit base", url: "https://www.ssa.gov/oact/cola/cbb.html" },
    { label: "IRS: SEP contribution limits", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/sep-contribution-limits-including-grandfathered-sarseps" },
  ],
  content: {
    introduction: "When you work for yourself, you take on jobs an employer would normally do: withholding tax, paying both halves of Social Security and Medicare, and keeping the records that prove your deductions. None of it is hard once it's set up, but the first year catches many freelancers out. This guide covers how self-employment income is taxed, how to pay during the year, and how to keep more of what you earn.",
    sections: [
      {
        heading: "Are you self-employed?",
        body: [
          "You are self-employed if you carry on a trade or business as a sole proprietor or independent contractor, are a member of a partnership or LLC that carries on a business, or run a side business alongside a job. Freelancers, consultants, [creators](/blogs/us-content-creator-taxes), rideshare and delivery drivers and online sellers all usually fall in this group. See [W-2 vs 1099 income](/blogs/us-w2-vs-1099-income-taxes) for how this differs from a job.",
          "If your net earnings from self-employment are $400 or more for the year, you must file a return and pay self-employment tax, even if your income is otherwise too low to require a return. If a client treats you as a contractor but controls your work like an employer, you may actually be an employee; the IRS has rules for deciding.",
        ],
      },
      {
        heading: "How self-employment income is taxed",
        body: [
          "You report income and expenses on Schedule C (see our [Schedule C walkthrough](/blogs/us-schedule-c-guide)). The net profit is subject to two taxes. Income tax at your normal rates, together with any other income. And self-employment tax: 12.4% for Social Security on the first $184,500 of combined wages and net self-employment earnings in 2026, plus 2.9% Medicare on all of it. Self-employment tax is figured on 92.35% of net profit, on Schedule SE; see [self-employment tax explained](/blogs/us-self-employment-tax).",
          "You deduct half of your self-employment tax when working out adjusted gross income, which roughly mirrors the employer's half of payroll taxes that an employee never sees. Higher earners also owe an extra 0.9% Medicare tax above $200,000 ($250,000 for joint filers).",
          "Pass-through owners can also deduct up to 20% of qualified business income. For 2026 the full deduction applies below $201,750 of taxable income ($403,500 joint), and from 2026 there is a $400 minimum deduction for anyone with at least $1,000 of qualified business income from an active business.",
        ],
        tip: "A simple rule for new freelancers: move 25% to 30% of every payment into a separate savings account for taxes. Adjust once your first return shows your real effective rate.",
      },
      {
        heading: "Quarterly estimated taxes",
        body: [
          "Because nothing is withheld from your freelance income, the IRS expects you to pay during the year if you will owe $1,000 or more. Use Form 1040-ES or pay online through IRS Direct Pay or your IRS account; see [quarterly estimated taxes](/blogs/us-quarterly-estimated-taxes) for the details. For 2027 income, the due dates are April 15, June 15 and September 15, 2027, and mid-January 2028. The last payment for 2026 is due January 15, 2027.",
          "You avoid the underpayment penalty if your payments plus any withholding cover at least 90% of this year's tax, or 100% of last year's tax (110% if last year's adjusted gross income was over $150,000). The prior-year rule is the easiest to plan around in a year when income is rising.",
          "If you also have a job, you can increase withholding from your paycheck with a new Form W-4 instead of, or as well as, making estimated payments.",
        ],
      },
      {
        heading: "1099s and record-keeping",
        body: [
          "Clients send Form 1099-NEC if they paid you $2,000 or more during 2026 (up from $600). Payment apps and marketplaces send Form 1099-K above $20,000 and 200 transactions. But all of your income is taxable, whether or not you get a form. See [the 1099-NEC threshold change](/blogs/us-1099-nec-threshold), [Form 1099-K for online sellers](/blogs/us-1099-k-online-sellers) and, if you work for clients abroad, [reporting foreign client income](/blogs/us-freelancers-foreign-clients).",
          "Keep a business bank account, invoices, receipts, a mileage log and a record of each estimated payment. Good records are what let you claim deductions with confidence and answer IRS letters quickly.",
        ],
      },
      {
        heading: "Deductions and retirement plans",
        body: [
          "Ordinary and necessary business expenses reduce both income tax and self-employment tax, so each deductible dollar is worth more to a freelancer than an itemized deduction is to an employee. The most commonly missed are in our list of [20 self-employed deductions](/blogs/us-self-employed-tax-deductions).",
          "Retirement plans are one of the largest deductions available. For 2026, a SEP IRA lets you contribute roughly 20% of net self-employment earnings, up to $72,000. A solo 401(k) allows an employee deferral of up to $24,500 plus an employer contribution, within the same $72,000 overall limit (plus catch-up contributions if you are 50 or older), which often allows more at lower income levels.",
          "You can also deduct health insurance premiums for yourself and your family if you weren't eligible for an employer's plan, and, in some occupations, qualified tips under the new [no tax on tips deduction](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
        ],
      },
      {
        heading: "When to consider an LLC or S corporation",
        body: [
          "A single-member LLC gives legal protection but, by default, doesn't change your tax. An S corporation election can reduce self-employment tax once profit is well above a reasonable salary for your work, but it adds payroll and a separate return. See [do freelancers need an LLC?](/blogs/us-llc-for-freelancers), [how an LLC is taxed](/blogs/us-llc-taxation-guide) and [LLC vs S corp](/blogs/llc-vs-scorp-tax-savings-guide).",
          "Drivers and delivery workers have some extra rules on vehicles, platform fees and tips; see [gig worker taxes](/blogs/us-gig-worker-taxes).",
        ],
      },
    ],
    faq: [
      {
        question: "How much tax does a freelancer pay?",
        answer: "Self-employment tax of 15.3% on most net earnings (2.9% above the $184,500 Social Security wage base for 2026), plus federal income tax at your normal rates and any state income tax. Deductions and the QBI deduction reduce the total.",
      },
      {
        question: "Do I have to pay quarterly taxes as a freelancer?",
        answer: "Yes, if you expect to owe $1,000 or more for the year after withholding and credits. Paying at least 100% of last year's tax (110% if your AGI was over $150,000) in four installments avoids the penalty.",
      },
      {
        question: "Do I need to report freelance income if I didn't get a 1099?",
        answer: "Yes. All self-employment income is taxable. From 2026 clients only issue Form 1099-NEC when they pay you $2,000 or more, so use your own records.",
      },
      {
        question: "What is the self-employment tax threshold?",
        answer: "You owe self-employment tax and must file a return if your net earnings from self-employment are $400 or more for the year.",
      },
    ],
  },
};
