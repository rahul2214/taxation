import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const firstEmployeePayrollChecklistPost: BlogPost = {
  id: "107",
  slug: "us-first-employee-payroll-checklist",
  title: "Hiring Your First Employee: Payroll and Tax Registration Checklist",
  excerpt: "Your first hire brings federal and state tax registrations, paperwork, payroll deposits and new filing deadlines. A step-by-step checklist from EIN and state accounts to W-4, I-9 and new hire reporting, your first payroll, and the returns that follow.",
  category: "Small Business",
  tags: ["First Employee", "Payroll Setup", "Employer Registration", "Form W-4", "Form I-9", "New Hire Reporting"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-payroll-taxes-explained",
    "us-worker-classification",
    "us-suta-state-unemployment-tax",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Hiring Your First Employee: Payroll and Tax Checklist",
    metaDescription: "A checklist for your first employee: EIN and state registrations, W-4, I-9 and new hire reporting, workers' comp, first payroll, deposits and filings.",
    keywords: [
      "hiring first employee checklist",
      "how to set up payroll",
      "first employee tax requirements",
      "new employer registration",
      "new hire reporting",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Before the first paycheck: an EIN, state withholding and unemployment accounts, workers' compensation coverage and a payroll system.",
    "Every new hire completes Form W-4 and Form I-9, and you report them to your state's new hire registry, usually within 20 days.",
    "You'll deposit withheld and employer payroll taxes on a schedule and file Form 941 quarterly, Form 940 annually and W-2s by January 31.",
    "Confirm the person is an employee, not a contractor, before setting up the arrangement.",
  ],
  sources: [
    { label: "IRS: Hiring employees", url: "https://www.irs.gov/businesses/small-businesses-self-employed/hiring-employees" },
    { label: "USCIS: Form I-9, Employment Eligibility Verification", url: "https://www.uscis.gov/i-9" },
    { label: "HHS Office of Child Support Services: New hire reporting", url: "https://www.acf.hhs.gov/css/employers/employer-responsibilities/new-hire-reporting" },
    { label: "US Department of Labor: Wage and hour compliance", url: "https://www.dol.gov/agencies/whd/flsa" },
  ],
  content: {
    introduction: "Hiring your first employee is a milestone, and a compliance project. You become responsible for withholding and paying taxes, verifying work eligibility, reporting the hire to your state, and filing a new set of returns. Most of it is one-time setup. Do it in order and before the first payday, and payroll becomes routine.",
    sections: [
      {
        heading: "Before you hire",
        body: [
          "Confirm it's an employee: if you control when, where and how the work is done, the person is likely an employee, not a contractor. See our [worker classification guide](/blogs/us-worker-classification).",
          "EIN: you need one to run payroll. If you've been operating with your SSN as a sole proprietor, apply now; see [getting an EIN](/blogs/us-ein-business-tax-setup).",
          "Wage and hour rules: check the federal, state and local minimum wage that applies, whether the role is exempt or non-exempt from overtime, and any state paid sick leave or pay frequency rules.",
        ],
      },
      {
        heading: "Registrations",
        body: [
          "State income tax withholding account with the state revenue agency (unless the state has no income tax).",
          "State unemployment insurance account with the state workforce agency; you'll receive a new employer rate. See our [SUTA guide](/blogs/us-suta-state-unemployment-tax).",
          "Other state programs where they apply, such as disability insurance or paid family leave, and any local payroll taxes.",
          "Federal deposits: enroll in EFTPS, or authorize your payroll provider to deposit for you.",
          "Workers' compensation insurance: required in almost every state once you have employees, through a private insurer or state fund.",
        ],
      },
      {
        heading: "Paperwork for each new hire",
        body: [
          "Form W-4: tells you how much federal income tax to withhold. Many states have their own withholding form.",
          "Form I-9: verifies identity and authorization to work in the US. The employee completes Section 1 by the first day of work, and you examine documents and complete Section 2 within three business days. Keep it on file, not with the IRS. Some states require E-Verify.",
          "New hire report: report the employee's name, address, SSN and start date to your state's new hire registry, generally within 20 days of hire. States use this for child support enforcement.",
          "Offer letter, pay rate, schedule, and any required state notices about pay and leave. Collect direct deposit details if you'll pay electronically.",
        ],
      },
      {
        heading: "Setting up payroll",
        body: [
          "Choose a payroll service or software. For most small employers, a provider that calculates withholding, makes deposits and files returns is worth the cost.",
          "Choose a pay frequency allowed in your state (weekly, biweekly, semimonthly or monthly).",
          "Run the first payroll: gross pay minus federal income tax, Social Security (6.2%) and Medicare (1.45%), state and local taxes, and any deductions. The business adds its own 7.65%, federal unemployment and state unemployment. See [payroll taxes explained](/blogs/us-payroll-taxes-explained).",
        ],
        tip: "Set up a separate bank account, or at least a reserve, for payroll taxes and move the tax amount there on each payday. Withheld taxes are trust fund money, and the penalties for not paying them are personal.",
      },
      {
        heading: "Deposits and filings",
        body: [
          "Deposits: as a new employer you'll usually deposit federal payroll taxes monthly, by the 15th of the following month. State schedules vary.",
          "Returns: Form 941 each quarter, Form 940 each year, and W-2s to employees and the Social Security Administration by January 31; see [Form 941 vs 940](/blogs/us-form-941-vs-940). State quarterly wage and unemployment reports follow their own calendars.",
          "Records: keep payroll records, time records for non-exempt employees, and employment tax records for at least four years.",
        ],
      },
      {
        heading: "Benefits and credits",
        body: [
          "Benefits aren't required for one employee under federal law (some states require paid sick leave or other benefits), but tax-free benefits can make a small employer competitive; see [tax-free fringe benefits](/blogs/us-tax-free-fringe-benefits). Starting a retirement plan or offering health coverage may qualify for [small business tax credits](/blogs/us-small-business-tax-credits). Family members are a special case; see [hiring your children](/blogs/us-hiring-your-children).",
        ],
      },
    ],
    faq: [
      {
        question: "What do I need before hiring my first employee?",
        answer: "An EIN, state withholding and unemployment registrations, workers' compensation insurance, and a payroll system, plus Forms W-4 and I-9 ready for the new hire.",
      },
      {
        question: "How soon must I report a new hire?",
        answer: "Most states require new hire reporting within 20 days of the hire date, though some require it sooner.",
      },
      {
        question: "When is Form I-9 due?",
        answer: "The employee completes Section 1 by the first day of work, and the employer completes Section 2 within three business days of the start date.",
      },
      {
        question: "Do I need workers' compensation for one employee?",
        answer: "In almost every state, yes. Rules on exemptions and owners vary, so check your state's requirements.",
      },
    ],
  },
};
