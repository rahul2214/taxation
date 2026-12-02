import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const selfEmploymentTaxPost: BlogPost = {
  id: "39",
  slug: "us-self-employment-tax",
  title: "Self-Employment Tax Explained: How the 15.3% Is Calculated and Reduced",
  excerpt: "Self-employment tax is Social Security and Medicare for people who work for themselves: 15.3% on most net earnings. How it's calculated on Schedule SE, the 2026 wage base, worked examples and the legitimate ways to reduce it.",
  category: "Small Business",
  tags: ["Self-Employment Tax", "Schedule SE", "Social Security Tax", "Medicare Tax", "Freelancer Taxes", "S Corp"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "llc-vs-scorp-tax-savings-guide",
    "us-quarterly-estimated-taxes",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Self-Employment Tax Explained: 15.3% Rate and How to Cut It",
    metaDescription: "How self-employment tax works for 2026: the 15.3% rate, the $184,500 wage base, the 92.35% rule, worked examples and legitimate ways to cut it.",
    keywords: [
      "self employment tax",
      "self employment tax rate",
      "schedule se",
      "how to reduce self employment tax",
      "self employment tax calculator",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Self-employment tax is 12.4% Social Security on earnings up to $184,500 in 2026 plus 2.9% Medicare on all earnings: 15.3% in total below the wage base.",
    "It applies to 92.35% of net profit, and you deduct half of it in working out adjusted gross income.",
    "You owe it once net earnings from self-employment are $400 or more, even if you owe no income tax.",
    "Business deductions, retirement plans and, for profitable businesses, an S corporation election are the main ways to reduce it.",
  ],
  sources: [
    { label: "IRS: Self-employment tax (Social Security and Medicare taxes)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" },
    { label: "SSA: 2026 contribution and benefit base", url: "https://www.ssa.gov/oact/cola/cbb.html" },
    { label: "IRS: About Schedule SE", url: "https://www.irs.gov/forms-pubs/about-schedule-se-form-1040" },
  ],
  content: {
    introduction: "Employees see 7.65% taken from their pay for Social Security and Medicare, and their employer quietly pays another 7.65%. When you work for yourself, you pay both halves, as self-employment tax. For many freelancers it's a bigger bill than income tax. Here's exactly how it is calculated and what you can legitimately do about it.",
    sections: [
      {
        heading: "The rates for 2026",
        body: [
          "Self-employment tax has two parts. Social Security: 12.4% of net earnings from self-employment up to the 2026 wage base of $184,500. Medicare: 2.9% of all net earnings, with no cap. Below the wage base, that's 15.3% in total.",
          "The wage base is shared with any wages from a job. If you earned $100,000 in W-2 wages, only $84,500 of self-employment earnings is subject to the 12.4% part in 2026. High earners also pay an extra 0.9% Medicare tax on combined earnings above $200,000 ($250,000 for joint filers).",
        ],
      },
      {
        heading: "How it's calculated",
        body: [
          "Start with net profit from Schedule C (or your share of partnership earnings). Multiply by 92.35%; this mirrors the fact that employees don't pay tax on the employer's half. Apply 15.3% up to the wage base and 2.9% above it. That's your self-employment tax, worked out on Schedule SE.",
          "Then you deduct half of the self-employment tax in working out adjusted gross income, which lowers your income tax (but not the self-employment tax itself). You must pay self-employment tax once net earnings are $400 or more, even if no income tax is due.",
        ],
      },
      {
        heading: "Worked examples",
        body: [
          "Net profit of $50,000: $50,000 x 92.35% = $46,175 x 15.3% = about $7,065 of self-employment tax. Half of it, about $3,532, is deducted for income tax.",
          "Net profit of $120,000: $110,820 x 15.3% = about $16,955.",
          "Net profit of $250,000: 92.35% is $230,875. Social Security applies to $184,500 (about $22,878) and Medicare to the full $230,875 (about $6,695), for about $29,573, plus 0.9% additional Medicare tax on earnings above the threshold.",
        ],
        tip: "Self-employment tax is paid through quarterly estimated payments along with income tax. See [quarterly estimated taxes](/blogs/us-quarterly-estimated-taxes) for dates and safe harbors.",
      },
      {
        heading: "Legitimate ways to reduce it",
        body: [
          "Claim every business expense. Each deductible dollar reduces net profit, so it reduces both self-employment tax and income tax. See our [20 self-employed deductions](/blogs/us-self-employed-tax-deductions).",
          "Consider an S corporation once profit is well above a reasonable salary for your work. You then pay Social Security and Medicare on the salary only, not on the remaining profit. See [S corp vs LLC](/blogs/llc-vs-scorp-tax-savings-guide) for worked numbers and the catches.",
          "Some items reduce income tax but not self-employment tax: retirement contributions to a SEP IRA or solo 401(k), the self-employed health insurance deduction and the QBI deduction. They are still valuable, just not for this tax.",
          "Spouses running a business together should understand how the profit is split: a qualified joint venture lets each spouse report their share and earn their own Social Security credits.",
        ],
      },
      {
        heading: "What self-employment tax pays for",
        body: [
          "Self-employment tax funds your own future Social Security retirement and disability benefits and Medicare, just as payroll tax does for employees. Lowering it also lowers the earnings credited to your Social Security record, which is worth keeping in mind for long-term planning.",
          "For the wider picture of how freelance income is taxed, see our [freelancer tax guide](/blogs/us-freelancer-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the self-employment tax rate for 2026?",
        answer: "15.3%: 12.4% for Social Security on net earnings up to $184,500 and 2.9% for Medicare on all net earnings, applied to 92.35% of net profit. An extra 0.9% Medicare tax applies above $200,000 ($250,000 joint).",
      },
      {
        question: "When do I have to pay self-employment tax?",
        answer: "When your net earnings from self-employment are $400 or more for the year. You pay it through quarterly estimated taxes and settle up on your return.",
      },
      {
        question: "Is self-employment tax deductible?",
        answer: "Half of it is deducted in working out adjusted gross income, which lowers your income tax. It doesn't reduce the self-employment tax itself.",
      },
      {
        question: "Does a retirement contribution reduce self-employment tax?",
        answer: "No. SEP IRA and solo 401(k) contributions reduce income tax but not self-employment tax. Business expenses and, for profitable businesses, an S corporation election are the main ways to reduce self-employment tax.",
      },
    ],
  },
};
