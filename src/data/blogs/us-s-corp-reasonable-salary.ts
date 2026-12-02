import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const sCorpReasonableSalaryPost: BlogPost = {
  id: "56",
  slug: "us-s-corp-reasonable-salary",
  title: "Reasonable Salary for S Corp Owners: How the IRS Judges It",
  excerpt: "S corporation owners who work in the business must pay themselves a reasonable salary before taking distributions. The factors the IRS looks at, how to set and document a number, and what happens if the salary is too low.",
  category: "Small Business",
  tags: ["S Corporation", "Reasonable Compensation", "Owner Salary", "Payroll Tax", "Distributions", "Self-Employment Tax"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "llc-vs-scorp-tax-savings-guide",
    "us-s-corp-owner-payroll",
    "us-form-1120s-s-corp-return",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "S Corp Reasonable Salary: How the IRS Judges It",
    metaDescription: "How to set a reasonable salary as an S corp owner: the factors the IRS uses, ways to document a number, and what happens if wages are too low.",
    keywords: [
      "s corp reasonable salary",
      "reasonable compensation s corp",
      "s corp owner salary",
      "s corp salary vs distribution",
      "irs reasonable compensation",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Shareholders who provide more than minor services to their S corporation are employees and must receive reasonable wages before taking distributions.",
    "There is no IRS formula or safe-harbor percentage. Reasonable means roughly what the business would pay someone else to do the same work.",
    "If the IRS finds wages too low, it can reclassify distributions as wages and assess back payroll taxes, penalties and interest.",
    "Document how you set the salary each year, using pay data for the roles you actually perform.",
  ],
  sources: [
    { label: "IRS: S corporation compensation and medical insurance issues", url: "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues" },
    { label: "IRS: Wage compensation for S corporation officers (FS-2008-25)", url: "https://www.irs.gov/newsroom/wage-compensation-for-s-corporation-officers" },
    { label: "IRS: Instructions for Form 1120-S", url: "https://www.irs.gov/instructions/i1120s" },
  ],
  content: {
    introduction: "The main tax appeal of an S corporation is simple: profit paid to the owner as wages carries payroll tax, while profit taken as a distribution doesn't. That gap is exactly why the IRS insists on a reasonable salary first. Set the number too low and the savings can turn into back taxes and penalties. Set it with a sensible method and good records, and the structure works as intended. This guide explains how the IRS looks at owner pay and how to arrive at a defensible figure.",
    sections: [
      {
        heading: "Why the salary rule exists",
        body: [
          "An S corporation's profit passes through to its shareholders and is taxed on their personal returns, but it isn't subject to self-employment tax. Wages paid to a shareholder-employee, on the other hand, carry Social Security and Medicare tax: 7.65% withheld from the employee and 7.65% paid by the corporation, up to the Social Security wage base ($184,500 for 2026) for the Social Security part.",
          "Without a salary rule, an owner could take every dollar as a distribution and pay no payroll tax at all. The IRS position, backed by the courts, is that a shareholder who works in the business is an employee, and the corporation must pay that person reasonable compensation before making distributions. Our [LLC vs S corp comparison](/blogs/llc-vs-scorp-tax-savings-guide) shows how the savings are calculated once a reasonable salary is in place.",
        ],
      },
      {
        heading: "The factors the IRS considers",
        body: [
          "There is no fixed formula. The IRS lists factors that courts have used to judge whether pay is reasonable, including:",
          "Your training and experience. Your duties and responsibilities. The time and effort you devote to the business. The corporation's dividend and distribution history. Payments to non-shareholder employees. The timing and manner of bonuses to key people. What comparable businesses pay for similar services. Compensation agreements. Any formula the business uses to set pay.",
          "The underlying question is: what would this business have to pay to hire someone else to do what you do? If you're the only person generating revenue, such as a consultant, designer or physician, a large share of the profit comes from your personal services, and the salary should reflect that.",
        ],
      },
      {
        heading: "Ways to arrive at a number",
        body: [
          "Market approach: look up pay for the roles you actually perform, in your region, using sources such as the Bureau of Labor Statistics occupational wage data, industry salary surveys, or job postings. If you spend most of your time as a senior software developer and some time on administration, weight the figures by the time spent on each.",
          "Cost approach: list the tasks you do and price them at what you'd pay others: an operations manager for some hours, a bookkeeper for others, a practitioner for the billable work.",
          "Sanity check against profit: if the business earns $40,000 a year, a $90,000 market salary isn't payable, and the salary can reasonably be lower. If it earns $300,000 mostly from your own work, a $25,000 salary will be hard to defend. Rules of thumb like \"60/40\" circulate widely but have no basis in the tax code or IRS guidance.",
        ],
        tip: "Write a one-page memo each year: the roles you performed, the hours on each, the pay data you used, and the salary you chose. If the IRS ever asks, a contemporaneous memo carries far more weight than a reconstruction.",
      },
      {
        heading: "What happens if the salary is too low",
        body: [
          "The IRS can reclassify some or all of your distributions as wages. The corporation then owes the employer and employee shares of Social Security and Medicare tax on the reclassified amount, plus federal unemployment tax where applicable, along with failure-to-deposit and accuracy penalties and interest.",
          "The best-known case is Watson v. United States, where a CPA paid himself a salary of $24,000 while taking far larger distributions. The court agreed with the IRS that reasonable pay for his work was about $91,000, and the difference was taxed as wages. The lesson is that courts look at what the work was worth, not at the label on the payment.",
          "Taking no salary at all while drawing distributions is the most obvious red flag. An S corporation can pay no salary in a year it has no profit to distribute and the owner draws nothing, but distributions without wages invite scrutiny.",
        ],
      },
      {
        heading: "Salary, health insurance and retirement",
        body: [
          "Health insurance the S corporation pays for a more-than-2% shareholder is included in the shareholder's W-2 box 1 wages but, when paid under a plan for employees, isn't subject to Social Security and Medicare tax. The shareholder can then generally claim the self-employed health insurance deduction on their personal return.",
          "Retirement contributions are tied to W-2 wages. A 401(k) employer contribution or a SEP contribution is calculated as a percentage of salary, so a very low salary also limits retirement savings. The [qualified business income deduction](/blogs/us-qbi-deduction-199a) can also interact with wages: reasonable compensation itself isn't qualified business income, and at higher incomes the deduction can depend on W-2 wages paid.",
          "Weigh these together. A slightly higher salary sometimes costs little in extra payroll tax and buys meaningful retirement contributions.",
        ],
      },
      {
        heading: "Putting the salary into practice",
        body: [
          "Reasonable salary must actually run through payroll: withholding, deposits, quarterly Form 941s and a year-end W-2. A year-end lump sum is possible but makes deposits and withholding harder; regular paychecks are easier to defend. Our guide to [running payroll as an S corp owner](/blogs/us-s-corp-owner-payroll) walks through the setup.",
          "Review the salary every year as the business grows. A figure that was reasonable when profit was $60,000 may be too low at $250,000. The wages and distributions both show up on the corporation's return; see our [Form 1120-S guide](/blogs/us-form-1120s-s-corp-return).",
        ],
      },
    ],
    faq: [
      {
        question: "Is there a safe harbor percentage for S corp owner salary?",
        answer: "No. The IRS has no percentage rule. Reasonable compensation is what the business would pay someone else for the same services, judged on factors such as your duties, time, experience and comparable pay.",
      },
      {
        question: "Can an S corp owner take only distributions and no salary?",
        answer: "Not if the owner provides more than minor services and the business has profit to pay them. The IRS can reclassify distributions as wages and assess payroll taxes, penalties and interest.",
      },
      {
        question: "How do I prove my S corp salary is reasonable?",
        answer: "Keep annual documentation: the roles you perform, the time spent on each, the salary data you relied on (such as BLS or industry surveys) and how you arrived at the figure.",
      },
      {
        question: "Does a higher S corp salary have any benefits?",
        answer: "Yes. It increases the base for retirement contributions such as 401(k) employer contributions and SEP contributions, and lowers audit risk on compensation.",
      },
    ],
  },
};
