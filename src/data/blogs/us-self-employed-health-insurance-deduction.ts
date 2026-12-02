import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const selfEmployedHealthInsuranceDeductionPost: BlogPost = {
  id: "101",
  slug: "us-self-employed-health-insurance-deduction",
  title: "Self-Employed Health Insurance Deduction: Who Qualifies",
  excerpt: "Self-employed people can deduct health insurance premiums for themselves and their families, without itemizing. Who qualifies, the monthly employer-plan rule, the profit limit, how S corp owners claim it, Medicare and long-term care premiums, and the marketplace credit interaction.",
  category: "Tax Deductions",
  tags: ["Self-Employed Health Insurance", "Health Insurance Deduction", "Freelancers", "S Corporation", "Form 7206", "Medicare Premiums"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "us-hsa-tax-rules",
    "us-s-corp-owner-payroll",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Self-Employed Health Insurance Deduction: Who Qualifies",
    metaDescription: "Who can take the self-employed health insurance deduction: employer-plan and profit limits, S corp owners, Medicare premiums and Form 7206.",
    keywords: [
      "self employed health insurance deduction",
      "health insurance deduction self employed",
      "form 7206",
      "s corp health insurance deduction",
      "deduct medicare premiums self employed",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Sole proprietors, partners, LLC members and more-than-2% S corporation shareholders can deduct medical, dental, vision and qualified long-term care premiums for themselves, their spouse and dependents.",
    "It's an above-the-line deduction, taken whether or not you itemize, but it doesn't reduce self-employment tax.",
    "You can't claim it for any month you were eligible for a subsidized employer plan, including through a spouse's employer.",
    "The deduction can't exceed the net profit of the business under which the plan is established.",
  ],
  sources: [
    { label: "IRS: About Form 7206, Self-Employed Health Insurance Deduction", url: "https://www.irs.gov/forms-pubs/about-form-7206" },
    { label: "IRS: Instructions for Form 7206", url: "https://www.irs.gov/instructions/i7206" },
    { label: "IRS: Publication 334, Tax Guide for Small Business", url: "https://www.irs.gov/publications/p334" },
  ],
  content: {
    introduction: "Employees get health insurance tax-free through their employer. The self-employed deduction is the closest equivalent for freelancers and small business owners: premiums for yourself and your family come off your income, whether or not you itemize. It's one of the most valuable deductions available to the self-employed, but it comes with eligibility tests that catch many people out.",
    sections: [
      {
        heading: "Who qualifies",
        body: [
          "Sole proprietors and single-member LLC owners with a net profit on Schedule C (or Schedule F), partners and multi-member LLC members with self-employment earnings, and shareholders owning more than 2% of an S corporation who receive wages from it.",
          "The insurance plan must be established under your business. For sole proprietors, a policy in your own name generally qualifies. For partners, the partnership pays or reimburses the premiums and reports them as guaranteed payments. For S corporation shareholders, the corporation pays or reimburses them and includes them in the shareholder's W-2 wages; see our [S corp owner payroll guide](/blogs/us-s-corp-owner-payroll).",
        ],
      },
      {
        heading: "What premiums count",
        body: [
          "Medical, dental and vision insurance for you, your spouse, your dependents, and children under 27 at the end of the year even if they're not dependents.",
          "Medicare premiums (Parts B, D and Medicare Advantage, and premiums for Part A if you pay them) paid by a self-employed person qualify.",
          "Qualified long-term care insurance premiums, up to an age-based annual limit per person.",
          "Marketplace (ACA) premiums you actually pay after the premium tax credit. If you get an advance premium credit, the deduction and the credit affect each other, and tax software calculates them together.",
        ],
      },
      {
        heading: "The two main limits",
        body: [
          "Employer plan eligibility: you can't deduct premiums for any month in which you were eligible to participate in a subsidized health plan offered by your employer or your spouse's employer. It's eligibility that counts, not whether you enrolled. If you start a W-2 job in September with benefits, you lose the deduction from September. Plans for long-term care are tested separately from medical plans.",
          "Earned income limit: the deduction can't exceed your net earnings from the business under which the plan is established, reduced by the deductible part of self-employment tax and any retirement contributions from that business. A business that runs at a loss produces no deduction for the year.",
        ],
        tip: "If your spouse has a job with subsidized family coverage you've chosen not to use, you generally can't take this deduction. In that case, premiums may still count as itemized medical expenses above 7.5% of AGI.",
      },
      {
        heading: "How it's claimed",
        body: [
          "The deduction is calculated on Form 7206 and taken on Schedule 1 of Form 1040 as an adjustment to income. It doesn't go on Schedule C and doesn't reduce self-employment tax.",
          "Premiums you don't deduct here, for example months when you were eligible for an employer plan, may be included with medical expenses on Schedule A if you itemize.",
          "If you have a high-deductible plan, contributing to an HSA adds a separate deduction; see our [HSA guide](/blogs/us-hsa-tax-rules).",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Deducting premiums on Schedule C, which overstates the business loss and understates self-employment tax. Forgetting to have the S corporation include the premiums in the shareholder's W-2. Taking the deduction for months covered by a spouse's employer plan. And claiming it in a loss year. For more deductions available to freelancers, see our [self-employed deductions guide](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "Can I deduct health insurance if I'm self-employed?",
        answer: "Yes, if you have net self-employment income and weren't eligible for a subsidized employer plan (yours or your spouse's) for the months involved. The deduction is taken on Schedule 1, without itemizing.",
      },
      {
        question: "Can S corp owners take the self-employed health insurance deduction?",
        answer: "Yes, if they own more than 2% and the S corporation pays or reimburses the premiums and includes them in the owner's W-2 wages.",
      },
      {
        question: "Can I deduct Medicare premiums as self-employed?",
        answer: "Yes. Medicare premiums paid by a self-employed person qualify, subject to the same limits.",
      },
      {
        question: "Does the deduction reduce self-employment tax?",
        answer: "No. It reduces income tax only. Self-employment tax is calculated on net business profit before this deduction.",
      },
    ],
  },
};
