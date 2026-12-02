import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const workerClassificationPost: BlogPost = {
  id: "71",
  slug: "us-worker-classification",
  title: "Contractor or Employee? How the IRS Decides Worker Classification",
  excerpt: "Calling someone a contractor doesn't make them one. How the IRS common-law test works, the separate Labor Department and state tests, what misclassification costs, and the ways to fix it.",
  category: "Small Business",
  tags: ["Worker Classification", "Independent Contractor", "Employee", "Misclassification", "Form SS-8", "Payroll Tax"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-w2-vs-1099-income-taxes",
    "us-payroll-taxes-explained",
    "us-1099-nec-threshold",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Contractor or Employee? IRS Worker Classification Rules",
    metaDescription: "How the IRS decides if a worker is a contractor or employee: the common-law test, Labor Department and state rules, misclassification costs and fixes.",
    keywords: [
      "independent contractor vs employee irs test",
      "worker classification",
      "irs common law test",
      "employee misclassification penalty",
      "form ss-8",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For federal tax, the IRS uses the common-law test: whether the business has the right to control what the worker does and how, judged by behavioral, financial and relationship factors.",
    "A contract or a 1099 label doesn't decide it; the actual working relationship does.",
    "Wage and hour law and state law use their own tests. The Labor Department issued a new final rule on November 19, 2026, and some states apply a stricter ABC test.",
    "Misclassification can mean back payroll taxes, penalties and interest. The IRS's Voluntary Classification Settlement Program offers reduced liability for businesses that reclassify going forward.",
  ],
  sources: [
    { label: "IRS: Independent contractor (self-employed) or employee?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee" },
    { label: "IRS: Understanding employee vs. contractor designation", url: "https://www.irs.gov/newsroom/understanding-employee-vs-contractor-designation" },
    { label: "IRS: Voluntary Classification Settlement Program", url: "https://www.irs.gov/businesses/small-businesses-self-employed/voluntary-classification-settlement-program" },
    { label: "US Department of Labor: Independent contractor rulemaking", url: "https://www.dol.gov/agencies/whd/flsa/misclassification/rulemaking" },
  ],
  content: {
    introduction: "Paying someone as an independent contractor is simpler and cheaper: no withholding, no employer payroll taxes, no benefits. That's exactly why worker classification gets scrutiny. If the relationship is really employment, the business owes the payroll taxes it didn't pay, along with penalties and interest, and may face wage and benefit claims as well. The good news is that the IRS test is well established, and most cases are clear once you look at how the work is actually done.",
    sections: [
      {
        heading: "The IRS common-law test",
        body: [
          "For federal employment taxes, a worker is an employee if the business has the right to control and direct not just the result of the work, but how it's done. The IRS groups the evidence into three categories.",
          "Behavioral control: does the business control or have the right to control what the worker does and how? Detailed instructions on when, where and how to work, required training in the business's methods, and evaluation of how work is done (not just the result) point to employment.",
          "Financial control: does the business control the business side of the job? Signs of contractor status include significant investment in their own tools or facilities, unreimbursed expenses, the opportunity for profit or loss, offering services to the market, and payment by the project rather than by the hour.",
          "Relationship of the parties: written contracts describing the relationship, employee-type benefits such as insurance or paid leave, an expectation that the relationship continues indefinitely, and whether the work is a key activity of the business.",
          "No single factor decides it, and the right to control matters even if the business doesn't exercise it.",
        ],
      },
      {
        heading: "Examples",
        body: [
          "Likely contractor: a web developer who builds a site for a fixed fee, uses their own equipment, sets their own hours, works for several clients and invoices on completion.",
          "Likely employee: a person who works set hours at the business's location, using its equipment, follows its procedures, is paid hourly, and has worked there continuously for two years doing the business's core work, even if they signed a contractor agreement and receive a 1099.",
          "Industry and the specific facts matter. Our guide to [W-2 vs 1099 income](/blogs/us-w2-vs-1099-income-taxes) covers the difference from the worker's side.",
        ],
      },
      {
        heading: "Other tests: labor law and states",
        body: [
          "Wage and hour law: the Fair Labor Standards Act decides minimum wage and overtime rights using an economic reality test. On November 19, 2026, the Labor Department announced a final rule replacing its 2024 rule and focusing on two core factors, the worker's control over the work and their opportunity for profit or loss, with other factors such as skill, permanence and integration also considered.",
          "State law: states apply their own tests for unemployment insurance, workers' compensation and wage laws. Some, such as California, use an ABC test under which a worker is an employee unless the business shows the worker is free from its control, performs work outside the usual course of its business, and is customarily engaged in an independent trade. A worker can be a contractor for federal tax and an employee under state law.",
        ],
      },
      {
        heading: "What misclassification costs",
        body: [
          "The business can owe the employer share of Social Security and Medicare, federal unemployment tax, and a portion of the income tax and employee FICA it should have withheld, plus penalties and interest. Reduced rates apply under section 3509 when the misclassification wasn't intentional; intentional disregard brings full liability.",
          "State consequences can include back unemployment contributions, workers' compensation penalties, and wage claims for overtime and benefits.",
        ],
        tip: "Review your contractors once a year: what they do, how long they've worked with you, and whether the arrangement has drifted toward employment. Relationships that start as projects often change over time.",
      },
      {
        heading: "Getting a determination or fixing a problem",
        body: [
          "Form SS-8: either the business or the worker can ask the IRS to determine status. It takes months, and the result applies to that relationship.",
          "Voluntary Classification Settlement Program: a business that has treated workers as contractors can reclassify them as employees going forward and pay a reduced amount for past employment taxes, with no interest or penalties on that amount and protection from an employment tax audit for prior years. It requires that the business consistently filed 1099s for those workers and isn't already under an employment tax audit.",
          "Section 530 relief: businesses that had a reasonable basis for contractor treatment, filed all required 1099s and treated similar workers consistently may be protected from federal employment tax liability.",
        ],
      },
      {
        heading: "If they are contractors",
        body: [
          "Collect a [Form W-9](/blogs/us-form-w9-backup-withholding) before paying, issue [Form 1099-NEC](/blogs/us-1099-nec-threshold) when payments reach the threshold ($2,000 for 2026), and keep contracts and invoices that reflect an independent relationship. If they're employees, set up payroll; see [payroll taxes explained](/blogs/us-payroll-taxes-explained).",
        ],
      },
    ],
    faq: [
      {
        question: "How does the IRS decide if a worker is a contractor or employee?",
        answer: "It applies the common-law test, looking at behavioral control, financial control and the relationship of the parties to decide whether the business has the right to direct how the work is done.",
      },
      {
        question: "Does a contractor agreement make someone a contractor?",
        answer: "No. A written agreement is one factor, but the actual working relationship decides classification.",
      },
      {
        question: "What happens if I misclassify an employee as a contractor?",
        answer: "The business can owe back payroll taxes, penalties and interest, plus state unemployment contributions and possible wage claims.",
      },
      {
        question: "What is the Voluntary Classification Settlement Program?",
        answer: "An IRS program that lets eligible businesses reclassify workers as employees going forward and settle past employment taxes at a reduced amount, without interest or penalties on that amount.",
      },
    ],
  },
};
