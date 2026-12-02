import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const sCorpOwnerPayrollPost: BlogPost = {
  id: "60",
  slug: "us-s-corp-owner-payroll",
  title: "Running Payroll as an S Corp Owner: A One-Person Payroll Setup",
  excerpt: "Once your business is taxed as an S corporation, your own salary has to run through payroll. A step-by-step setup for a one-person payroll: registrations, pay frequency, deposits, quarterly and year-end filings, and health insurance.",
  category: "Small Business",
  tags: ["S Corporation", "Payroll", "Owner Salary", "Form 941", "W-2", "One-Person Business"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-s-corp-reasonable-salary",
    "us-payroll-taxes-explained",
    "us-form-1120s-s-corp-return",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "S Corp Payroll for Owners: One-Person Payroll Setup",
    metaDescription: "Set up payroll as a one-person S corp: state registrations, pay schedule, tax deposits, Forms 941 and 940, W-2s and shareholder health insurance.",
    keywords: [
      "s corp payroll",
      "s corp owner payroll",
      "how to pay yourself s corp",
      "one person s corp payroll",
      "s corp health insurance w2",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "An S corp owner who works in the business is an employee, so a reasonable salary must go through payroll with withholding and deposits.",
    "Register for state withholding and unemployment accounts before the first paycheck, and enroll in EFTPS for federal deposits.",
    "A one-person payroll still files Form 941 quarterly (or 944 if notified), Form 940 and a W-2 each year.",
    "Shareholder health insurance premiums paid by the corporation must be added to the owner's W-2 wages.",
  ],
  sources: [
    { label: "IRS: S corporation employees, shareholders and corporate officers", url: "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-employees-shareholders-and-corporate-officers" },
    { label: "IRS: Publication 15 (Circular E), Employer's Tax Guide", url: "https://www.irs.gov/publications/p15" },
    { label: "IRS: S corporation compensation and medical insurance issues", url: "https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues" },
    { label: "EFTPS: Electronic Federal Tax Payment System", url: "https://www.eftps.gov/" },
  ],
  content: {
    introduction: "Electing S corporation status changes one thing about how you get paid: part of your income now has to come as a paycheck. For many owners this is their first time running payroll, and it's often just for themselves. The good news is that a one-person payroll is simple once it's set up. The setup is where people slip, usually by skipping a state registration or forgetting that the corporation, not you, now owes payroll taxes every pay period.",
    sections: [
      {
        heading: "Before the first paycheck",
        body: [
          "Confirm the S election is in effect. Form 2553 must be accepted by the IRS; the acceptance letter shows the effective date. Payroll should start from that date, not from the next January.",
          "Decide your salary. It must be reasonable for the work you do, based on what the business would pay someone else. Our [reasonable salary guide](/blogs/us-s-corp-reasonable-salary) explains how to set and document it.",
          "Complete your own Form W-4 and state withholding form, and an I-9, just as any employee would. Keep them in the company's records.",
        ],
      },
      {
        heading: "Registrations",
        body: [
          "Federal: the corporation already has an EIN. Enroll it in EFTPS (or authorize your payroll provider) so deposits can be made electronically.",
          "State withholding account: register with your state's tax agency if the state has an income tax.",
          "State unemployment account: register with the state workforce or labor agency. Corporate officers are generally covered employees for unemployment purposes, but some states let certain officers or shareholders opt out, so check your state's rules.",
          "Workers' compensation: rules for owners and officers vary by state. Some states require coverage; others let officers exclude themselves.",
          "Local: a few cities and counties have their own payroll taxes. If you live or work in one of those localities, register there too.",
        ],
      },
      {
        heading: "Choosing how to run it",
        body: [
          "A payroll service is the practical choice for most one-person S corps. It calculates withholding, makes federal and state deposits, files the quarterly and annual returns and produces the W-2. For a single employee, the cost is usually modest compared with the penalty risk of doing it by hand.",
          "Doing it yourself is possible: you calculate withholding from IRS Publication 15-T and the state tables, deposit through EFTPS and the state system, and file each return. It's manageable if you're organized, but every missed deposit or late return carries a penalty.",
          "Pay frequency is your choice: monthly or quarterly paychecks are common for single-owner companies. A single year-end paycheck is allowed but makes estimated tax planning and deposits harder; regular pay is easier to defend as reasonable salary.",
        ],
        tip: "Set the payroll to pull from the business account on a fixed date each month, then transfer distributions separately. Keeping wages and distributions as distinct transactions makes the books and the 1120-S much cleaner.",
      },
      {
        heading: "What happens each pay period",
        body: [
          "From your gross salary, the payroll withholds federal income tax, your 7.65% share of Social Security and Medicare, and any state income tax and employee-paid state contributions. The corporation adds its own 7.65% share and any state unemployment tax. See our [payroll taxes explained guide](/blogs/us-payroll-taxes-explained) for the rates.",
          "Deposits: as a new employer you'll usually be a monthly depositor, paying each month's federal taxes by the 15th of the next month. If your total for a quarter is under $2,500, you can pay with the quarterly return instead. State deposit schedules differ.",
          "Because the corporation withholds income tax from your salary, you can adjust your W-4 to cover tax on your share of S corporation profit as well, reducing or replacing personal [quarterly estimated payments](/blogs/us-quarterly-estimated-taxes).",
        ],
      },
      {
        heading: "Quarterly and year-end filings",
        body: [
          "Form 941 each quarter (April 30, July 31, October 31, January 31), unless the IRS has notified you to file Form 944 annually. State quarterly withholding and unemployment returns.",
          "At year-end: Form 940 for federal unemployment tax by January 31, and your Form W-2 to yourself and to the Social Security Administration with Form W-3 by January 31. The W-2 wages must match the officer compensation reported on the corporation's [Form 1120-S](/blogs/us-form-1120s-s-corp-return).",
        ],
      },
      {
        heading: "Health insurance and other benefits",
        body: [
          "If the corporation pays or reimburses health insurance premiums for a more-than-2% shareholder, the premiums are added to the shareholder's W-2 box 1 wages. They aren't subject to Social Security and Medicare tax when provided under a plan for employees, and the shareholder can generally take the self-employed health insurance deduction on their own return. The amount needs to be on the W-2 before the payroll year closes, so tell your payroll provider by December.",
          "Retirement contributions such as a solo 401(k) employer match or a SEP are based on your W-2 wages, so salary decisions and retirement plans should be made together. Business costs you pay personally, such as a home office or mileage, can be reimbursed tax-free through an [accountable plan](/blogs/us-accountable-plan), and our [fringe benefits guide](/blogs/us-tax-free-fringe-benefits) covers which benefits stay tax-free for owners.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to run payroll if I'm the only employee of my S corp?",
        answer: "Yes. If you provide more than minor services to the S corporation, you're an employee and must receive reasonable wages through payroll with tax withholding and deposits.",
      },
      {
        question: "How often should an S corp owner run payroll?",
        answer: "Any regular schedule works. Monthly or quarterly is common for one-person companies. Regular pay is easier to manage and defend than a single year-end payment.",
      },
      {
        question: "Does a one-person S corp pay unemployment tax?",
        answer: "Generally yes for federal unemployment tax (FUTA), since corporate officers are employees. State unemployment rules vary, and some states allow certain officers to be excluded.",
      },
      {
        question: "How is S corp owner health insurance reported?",
        answer: "Premiums paid by the S corporation for a more-than-2% shareholder are included in W-2 box 1 wages but not in Social Security and Medicare wages, and the owner may claim the self-employed health insurance deduction.",
      },
    ],
  },
};
