import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const hiringYourChildrenPost: BlogPost = {
  id: "118",
  slug: "us-hiring-your-children",
  title: "Hiring Your Children in Your Business: Tax Rules and Payroll",
  excerpt: "Paying your children for real work in your business can shift income to their lower bracket and, for sole proprietors, avoid payroll taxes. The rules for each business type, how much is tax-free with the 2026 standard deduction, the Roth IRA angle, and the records you need.",
  category: "Small Business",
  tags: ["Hiring Children", "Family Employees", "Payroll", "Sole Proprietor", "Roth IRA for Kids", "Tax Planning"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-first-employee-payroll-checklist",
    "us-payroll-taxes-explained",
    "us-worker-classification",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Hiring Your Children in Your Business: Tax Rules",
    metaDescription: "Hiring your kids: FICA and FUTA exemptions for sole proprietors, the $16,100 standard deduction, S corp rules, Roth IRAs and records to keep.",
    keywords: [
      "hiring your children tax",
      "hire your kids tax deduction",
      "paying children in family business",
      "child employee fica exemption",
      "roth ira for kids",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Reasonable wages paid to your child for real work are a business deduction and taxable income to the child, often at a 0% or 10% rate.",
    "A child's earned income up to the standard deduction ($16,100 for 2026) generally owes no federal income tax.",
    "In a sole proprietorship or a partnership owned only by the parents, wages to a child under 18 are exempt from Social Security and Medicare, and under 21 from FUTA. Corporations get no exemption.",
    "The work must be real, age-appropriate and paid at a reasonable rate, with timesheets and payroll records to prove it.",
  ],
  sources: [
    { label: "IRS: Family help (family employees)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/family-help" },
    { label: "IRS: Publication 15 (Circular E), family employees", url: "https://www.irs.gov/publications/p15" },
    { label: "US Department of Labor: Child labor provisions (FLSA)", url: "https://www.dol.gov/agencies/whd/child-labor" },
  ],
  content: {
    introduction: "Business owners whose children help out, whether answering phones, packing orders, cleaning, managing social media or filing, can pay them for that work. Done properly, it moves income from the parent's high bracket to the child's low one, gives the child earned income for a Roth IRA, and in some business structures avoids payroll taxes entirely. Done carelessly, with made-up work or inflated pay, it doesn't hold up in an audit.",
    sections: [
      {
        heading: "Why it saves tax",
        body: [
          "Wages paid to your child are deductible by the business, reducing your taxable income (and self-employment tax for a sole proprietor). The child reports the wages, but a dependent child's earned income up to the standard deduction, $16,100 for 2026, owes no federal income tax. Earned income isn't subject to the kiddie tax that applies to investment income.",
          "Example: a parent in the 24% bracket who also pays self-employment tax pays a 15-year-old $10,000 for real work in a sole proprietorship. The business deduction saves roughly $3,800 in income and self-employment tax, and the child owes nothing.",
          "You can still claim the child as a dependent if the other tests are met; see [claiming dependents](/blogs/us-claiming-dependents).",
        ],
      },
      {
        heading: "Payroll tax rules by business type",
        body: [
          "Sole proprietorship, or a partnership owned only by the child's parents: wages to a child under 18 are exempt from Social Security and Medicare, and wages to a child under 21 are exempt from federal unemployment tax. A single-member LLC owned by a parent is treated as a sole proprietorship for this purpose.",
          "S corporation, C corporation, or a partnership with other partners: no exemption. The child's wages are subject to the usual payroll taxes like any other employee's. Income shifting can still help, but the payroll tax saving disappears.",
          "State rules vary on unemployment and other payroll taxes for family members.",
        ],
      },
      {
        heading: "Making it legitimate",
        body: [
          "Real work: tasks the business genuinely needs, and that you'd pay someone else to do. Age matters: a 7-year-old can reasonably do some simple tasks, but complex work claimed for a young child invites scrutiny.",
          "Reasonable pay: at a rate you'd pay an unrelated person for the same work, for hours actually worked.",
          "Paperwork: a W-4 and I-9, timesheets describing the work, regular payroll with pay stubs, a W-2 at year-end, and payment into an account in the child's name. Payments should actually belong to the child, even if you manage the account for them.",
          "Child labor laws: federal and state rules limit hours and tasks for minors; children employed by parents in a business wholly owned by the parents are exempt from many federal rules, but not from hazardous-occupation limits in non-agricultural work.",
        ],
        tip: "Keep a simple log for each pay period: date, hours, tasks. In an audit, the question is usually whether the work happened and whether the pay was reasonable, and a contemporaneous log answers both.",
      },
      {
        heading: "The Roth IRA opportunity",
        body: [
          "Because the child has earned income, they can contribute up to the lesser of their earnings or $7,500 for 2026 to a Roth IRA (a parent can set up a custodial Roth). Decades of tax-free growth make this one of the most valuable parts of the strategy.",
          "Contributions can come from the child's wages; parents can also give the child money to fund it, as long as the child has at least that much earned income.",
        ],
      },
      {
        heading: "Setting it up",
        body: [
          "Treat it like any hire: get the paperwork in place, run payroll (or at least issue regular documented paychecks), and file the W-2. Our [first employee checklist](/blogs/us-first-employee-payroll-checklist) walks through registrations, and [payroll taxes explained](/blogs/us-payroll-taxes-explained) covers withholding. If your child is truly helping as an independent contractor (rare for minors), [worker classification rules](/blogs/us-worker-classification) apply instead.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I hire my child and deduct their wages?",
        answer: "Yes, if the child does real work for the business and is paid a reasonable wage for it. The wages are deductible and taxable to the child.",
      },
      {
        question: "Do I have to withhold Social Security tax for my child?",
        answer: "Not if the business is a sole proprietorship or a partnership owned only by the child's parents and the child is under 18. Corporations and other partnerships must withhold.",
      },
      {
        question: "How much can my child earn tax-free?",
        answer: "Up to the standard deduction, $16,100 for 2026, of earned income without owing federal income tax, assuming no other income.",
      },
      {
        question: "Can my child open a Roth IRA with business wages?",
        answer: "Yes. A child with earned income can contribute up to the lesser of their earnings or $7,500 for 2026, usually through a custodial Roth IRA.",
      },
    ],
  },
};
