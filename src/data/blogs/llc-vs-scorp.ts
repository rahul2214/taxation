import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const llcVsScorpPost: BlogPost = {
  id: "2",
  slug: "llc-vs-scorp-tax-savings-guide",
  title: "S Corp vs LLC: When the S Corporation Election Actually Saves Tax",
  excerpt: "An S corporation election can cut self-employment tax, but only once profit is comfortably above a reasonable salary, and only after the extra costs. Worked 2026 examples, the reasonable salary rule, the QBI and state-tax catches, and how to elect.",
  category: "Small Business",
  tags: ["LLC", "S-Corp", "S Corp Election", "Form 2553", "Self Employment Tax", "Reasonable Salary"],
  author: POLARIS_TEAM_AUTHOR,
  date: "October 10, 2026",
  readTime: "9 min read",
  imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1200&h=675",
  trending: true,
  views: 22410,
  relatedSlugs: [
    "us-llc-taxation-guide",
    "us-small-business-tax-guide",
    "us-freelancer-tax-guide",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "S Corp vs LLC: When the S Corp Election Saves Tax (2026)",
    metaDescription: "When does an S corp election save tax? Worked 2026 examples, the reasonable salary rule, extra costs, QBI and state-tax catches, and the Form 2553 deadline.",
    keywords: [
      "s corp vs llc",
      "s corp election",
      "form 2553",
      "s corp tax savings",
      "reasonable salary s corp",
      "llc vs s corp tax savings",
    ],
    publishedIso: "2026-10-10T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "An LLC is a legal structure; an S corporation is a tax election. Most S corps for small businesses are LLCs that filed Form 2553.",
    "The saving comes from paying Social Security and Medicare tax only on a reasonable salary, not on all of the profit.",
    "On $120,000 of 2026 profit with a $60,000 salary, payroll-type taxes fall from about $16,955 to $9,180, a saving of about $7,775 before extra costs.",
    "Extra payroll and return costs, a smaller QBI deduction and some state taxes reduce the saving, so model it before electing.",
  ],
  sources: [
    { label: "IRS: S corporations", url: "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporations" },
    { label: "IRS: About Form 2553", url: "https://www.irs.gov/forms-pubs/about-form-2553" },
    { label: "IRS: Wage compensation for S corporation officers", url: "https://www.irs.gov/newsroom/wage-compensation-for-s-corporation-officers" },
    { label: "SSA: 2026 contribution and benefit base", url: "https://www.ssa.gov/oact/cola/cbb.html" },
  ],
  content: {
    introduction: "\"Should my LLC become an S corp?\" is one of the most common questions small business owners ask, and the honest answer is: sometimes. The S corporation election can cut Social Security and Medicare tax substantially for a profitable owner-operated business. It also adds payroll, a separate return and some traps that can wipe out the saving at lower profit levels. Here is how to tell which side of the line you are on.",
    sections: [
      {
        heading: "LLC and S corp are not alternatives",
        body: [
          "An LLC is created under state law and protects you from the business's debts. An S corporation is a federal tax classification. A single-member LLC is taxed by default like a sole proprietorship; it can keep its LLC legal form and file Form 2553 to be taxed as an S corporation. So the real question is whether your LLC should elect S status. See [how an LLC is taxed](/blogs/us-llc-taxation-guide) for the default rules.",
        ],
      },
      {
        heading: "Where the saving comes from",
        body: [
          "As a sole proprietor or partner, you pay 15.3% self-employment tax (12.4% Social Security up to $184,500 in 2026, plus 2.9% Medicare) on 92.35% of your entire net profit. In an S corporation, you're an employee: you pay yourself a reasonable salary through payroll, which bears the same 15.3% in employee and employer shares, and the remaining profit passes through to you on a K-1 free of Social Security and Medicare tax. Income tax applies to all of it either way.",
          "Example for 2026: on $120,000 of profit, self-employment tax is about $16,955. As an S corp paying a $60,000 salary, payroll taxes are $9,180, a difference of about $7,775. On $80,000 of profit with a $50,000 salary, the difference is about $3,650. On $200,000 with a $90,000 salary, it's about $14,460, partly because profit above the $184,500 wage base already avoided the 12.4% Social Security tax.",
        ],
        tip: "These figures are before extra costs and the effects below. The right comparison is your after-cost, after-QBI, after-state-tax result in both structures.",
      },
      {
        heading: "The reasonable salary rule",
        body: [
          "Shareholders who work in the business must be paid reasonable compensation for their services before taking distributions: what the business would have to pay someone else to do the same work. The IRS looks at your role, hours, experience, industry pay data and what the company earns. Our [reasonable salary guide](/blogs/us-s-corp-reasonable-salary) explains how to set and document the figure, and [running payroll as an S corp owner](/blogs/us-s-corp-owner-payroll) covers the setup.",
          "A salary set too low is the classic S corp audit issue. If the IRS reclassifies distributions as wages, it assesses the payroll taxes plus penalties and interest. For businesses where profit comes mainly from the owner's own work, such as consultants and many professionals, a reasonable salary is often a large share of profit, which shrinks the saving.",
        ],
      },
      {
        heading: "The costs and catches",
        body: [
          "Extra costs: running payroll (a payroll provider, quarterly Forms 941, annual Form 940 and W-2s, state unemployment registration), a separate Form 1120-S with K-1s due March 15, and often more bookkeeping. Get quotes; these costs fall more heavily on smaller businesses.",
          "The QBI deduction: your salary is not qualified business income, so the 20% QBI deduction applies to a smaller amount. Above the 2026 threshold ($201,750 single, $403,500 joint) the W-2 wages you pay can help it instead, so the effect depends on your income.",
          "State taxes: some states tax S corporations directly. California, for example, charges S corps a 1.5% franchise tax on net income (minimum $800), and New York City doesn't recognize the S election for its own corporate tax. Others offer pass-through entity tax elections that can help owners deduct state tax. See our [state income tax guide](/blogs/us-state-income-tax-guide).",
          "Other effects: lower wages mean lower Social Security earnings on your record, retirement contributions based on salary rather than profit, and less flexibility to take money out unevenly among owners.",
        ],
      },
      {
        heading: "Who usually benefits, and who doesn't",
        body: [
          "The election tends to pay off for owner-operated businesses with steady profit well above a reasonable salary for the owner's role, such as an agency, trade or e-commerce business where profit isn't purely the owner's own hours. It tends not to pay off at low or irregular profit, when a reasonable salary would take most of the profit, or when the business has owners who aren't eligible.",
          "Eligibility: an S corporation can have no more than 100 shareholders and one class of stock, and its owners must be US citizens or residents (or certain trusts and estates). A nonresident alien owner rules it out. Companies planning to raise venture capital usually need a C corporation instead; see [C corporation taxes](/blogs/us-c-corporation-taxes).",
        ],
      },
      {
        heading: "How and when to elect",
        body: [
          "File Form 2553, signed by all shareholders. For the election to apply for a full calendar year, file within two months and 15 days of the start of the year: by March 15, 2027 for 2027. A new business has two months and 15 days from when it starts. If you're late, the IRS grants relief in many cases where there was reasonable cause, under Revenue Procedure 2013-30.",
          "Set up payroll before you take your first salary, and track estimated taxes on the K-1 income. Our [small business tax guide](/blogs/us-small-business-tax-guide) covers the wider picture.",
        ],
      },
    ],
    faq: [
      {
        question: "At what profit does an S corp make sense?",
        answer: "There's no fixed number. The saving depends on how much of your profit is above a reasonable salary for your work, your state, your QBI position and the extra costs. Model both structures with your own figures; for many owner-operators the break-even is somewhere in the tens of thousands of dollars of profit above salary.",
      },
      {
        question: "Can I convert my existing LLC into an S corp?",
        answer: "Yes. The LLC keeps its legal form and files Form 2553 to be taxed as an S corporation. For a calendar-year business, file by March 15 for the election to cover the whole year; late-election relief is often available.",
      },
      {
        question: "What is a reasonable salary for an S corp owner?",
        answer: "What the business would pay someone else to do the same work, based on your duties, hours, experience, industry pay data and the company's earnings. Document how you set it.",
      },
      {
        question: "Can a foreign owner have an S corporation?",
        answer: "No. S corporation shareholders must be US citizens or residents, or certain trusts and estates. A foreign-owned LLC can be taxed as a disregarded entity, partnership or C corporation.",
      },
    ],
  },
};
