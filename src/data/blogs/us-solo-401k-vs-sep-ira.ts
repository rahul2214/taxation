import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const solo401kVsSepIraPost: BlogPost = {
  id: "115",
  slug: "us-solo-401k-vs-sep-ira",
  title: "Solo 401(k) vs SEP IRA: Retirement Plans for the Self-Employed",
  excerpt: "Freelancers and small business owners can save far more for retirement than an IRA allows. How the solo 401(k) and SEP IRA work, the 2026 limits, worked examples at different incomes, Roth options, deadlines and which plan fits which situation.",
  category: "Retirement & Planning",
  tags: ["Solo 401(k)", "SEP IRA", "Self-Employed Retirement", "Freelancers", "Retirement Contributions", "2026 Limits"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "us-roth-conversion",
    "us-year-end-tax-planning-business",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Solo 401(k) vs SEP IRA: 2026 Limits for the Self-Employed",
    metaDescription: "Solo 401(k) vs SEP IRA for 2026: the $72,000 limit, $24,500 deferrals and catch-ups, worked examples, Roth options, deadlines and which plan fits you.",
    keywords: [
      "solo 401k vs sep ira",
      "solo 401k contribution limit 2026",
      "sep ira contribution limit 2026",
      "self employed retirement plan",
      "best retirement plan for self employed",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Both plans allow total contributions of up to $72,000 for 2026, but the solo 401(k) usually lets you reach that at a much lower income.",
    "A SEP IRA allows employer contributions only, up to about 20% of net self-employment earnings (25% of W-2 pay for S corp owners).",
    "A solo 401(k) adds employee deferrals of up to $24,500 (plus catch-ups) on top of employer contributions, and can offer Roth contributions.",
    "SEP IRAs are simpler and can be opened by the tax-filing deadline; solo 401(k)s involve more paperwork and Form 5500-EZ once assets pass $250,000.",
  ],
  sources: [
    { label: "IRS: One-participant 401(k) plans", url: "https://www.irs.gov/retirement-plans/one-participant-401k-plans" },
    { label: "IRS: Simplified Employee Pension plan (SEP)", url: "https://www.irs.gov/retirement-plans/plan-sponsor/simplified-employee-pension-plan-sep" },
    { label: "IRS: 401(k) limit increases to $24,500 for 2026", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
    { label: "IRS: Publication 560, Retirement Plans for Small Business", url: "https://www.irs.gov/publications/p560" },
  ],
  content: {
    introduction: "If you work for yourself, you are both employer and employee, and the tax code lets you contribute in both roles. The two main plans for one-person businesses are the SEP IRA and the solo 401(k). Both can shelter large amounts from tax, but they work differently, and at most income levels one lets you save considerably more.",
    sections: [
      {
        heading: "How each plan works",
        body: [
          "SEP IRA: only the employer contributes. A sole proprietor can contribute up to 25% of net self-employment earnings after deducting the contribution itself and half of self-employment tax, which works out to about 20% of net profit. For an S corporation owner, it's 25% of W-2 salary. The 2026 maximum is $72,000, using compensation up to $360,000.",
          "Solo 401(k): available to businesses with no employees other than the owner and spouse. You contribute as the employee (up to $24,500 for 2026, plus $8,000 at age 50 or older, or $11,250 at 60 to 63) and as the employer (the same 20% or 25% as a SEP). The total, excluding catch-ups, is capped at $72,000.",
        ],
      },
      {
        heading: "Worked examples for 2026",
        body: [
          "Sole proprietor, $60,000 net profit, age 40: employer contribution about $11,150 (20% of profit after half of SE tax). SEP total: about $11,150. Solo 401(k): $24,500 deferral + $11,150 = about $35,650.",
          "Sole proprietor, $150,000 net profit, age 52: employer contribution about $27,900. SEP: about $27,900. Solo 401(k): $24,500 + $8,000 catch-up + $27,900 = about $60,400.",
          "Sole proprietor, $350,000 net profit: the employer contribution alone reaches the $72,000 cap, so a SEP and a solo 401(k) allow the same total (plus catch-ups in the 401(k)).",
          "These are estimates; the exact employer limit depends on your self-employment tax calculation. Your preparer or plan provider can compute it precisely.",
        ],
        tip: "If you also have a day job with a 401(k), your $24,500 employee deferral limit is shared across all 401(k) and 403(b) plans. Employer contributions to your solo 401(k) aren't affected by the other plan.",
      },
      {
        heading: "Roth options",
        body: [
          "Solo 401(k)s can offer Roth employee deferrals, and under SECURE 2.0, plans may allow Roth employer contributions too. SEP IRAs may now also accept Roth contributions if the provider offers it. Roth contributions give no deduction now, but qualified withdrawals are tax-free. See our [Roth conversion guide](/blogs/us-roth-conversion) for weighing Roth versus pre-tax.",
          "From 2026, catch-up contributions for people whose prior-year wages from the employer exceeded the threshold must be made as Roth; this mainly affects S corporation owners with higher salaries.",
        ],
      },
      {
        heading: "Deadlines and paperwork",
        body: [
          "SEP IRA: can be opened and funded up to your tax return due date, including extensions. Paperwork is a simple adoption form, and there's no annual filing.",
          "Solo 401(k): under the SECURE Acts, a new plan can generally be adopted after year-end, by the tax return due date, and a sole proprietor's employee deferrals for that first plan year can be made until the return due date (without extensions). In later years, deferral elections need to be made by year-end. Employer contributions are due by the return deadline including extensions. Once plan assets exceed $250,000 at year-end, you must file Form 5500-EZ.",
          "Both are deductions: a sole proprietor's contributions are deducted on Schedule 1 (reducing income tax but not self-employment tax), while an S corporation deducts employer contributions as a business expense.",
        ],
      },
      {
        heading: "Which to choose",
        body: [
          "Solo 401(k) is usually better if you want to save as much as possible at incomes under about $300,000, want Roth contributions, or might want a plan loan.",
          "SEP IRA suits people who want simplicity, decide late in the year, or have incomes high enough that the employer contribution alone hits the cap.",
          "Hiring employees changes things: a SEP must cover eligible employees at the same percentage, and a solo 401(k) is no longer available once you have eligible non-spouse employees. Starting a plan may also qualify for [retirement plan tax credits](/blogs/us-small-business-tax-credits). For more deductions, see our [self-employed deductions guide](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the solo 401(k) contribution limit for 2026?",
        answer: "Up to $72,000 in combined employee and employer contributions, plus catch-ups of $8,000 at age 50 or older or $11,250 at ages 60 to 63. Employee deferrals alone are capped at $24,500.",
      },
      {
        question: "How much can I put in a SEP IRA for 2026?",
        answer: "Up to about 20% of net self-employment earnings (25% of W-2 pay for S corp owners), with a maximum of $72,000.",
      },
      {
        question: "Can I have a solo 401(k) if I have employees?",
        answer: "No, apart from a spouse. Once you have eligible employees, you'd need a regular 401(k) or a SEP or SIMPLE IRA that covers them.",
      },
      {
        question: "When is the deadline to open a SEP IRA?",
        answer: "Your tax return due date, including extensions, for the year you want the contribution to count.",
      },
    ],
  },
};
