import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const payrollTaxesExplainedPost: BlogPost = {
  id: "57",
  slug: "us-payroll-taxes-explained",
  title: "Payroll Taxes Explained: What Employers Withhold and Pay",
  excerpt: "Every paycheck involves taxes withheld from the employee and taxes the employer pays on top. A plain guide to FICA, FUTA, state unemployment and withholding, the 2026 rates, deposit schedules and the forms that go with them.",
  category: "Small Business",
  tags: ["Payroll Taxes", "FICA", "FUTA", "Form 941", "Form 940", "Employers"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-s-corp-owner-payroll",
    "us-w2-vs-1099-income-taxes",
    "us-business-tax-deadlines",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Payroll Taxes Explained: What Employers Withhold and Pay",
    metaDescription: "Employer payroll taxes for 2026: FICA rates and wage base, FUTA, state unemployment, withholding, deposit schedules and Forms 941, 940 and W-2.",
    keywords: [
      "payroll taxes",
      "employer payroll taxes",
      "fica tax rate 2026",
      "futa tax",
      "payroll tax deposit schedule",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Employers withhold federal income tax and the employee's 7.65% FICA share, and pay a matching 7.65% themselves. Social Security applies up to $184,500 of wages in 2026.",
    "FUTA is 6% on the first $7,000 of each employee's wages, usually reduced to 0.6% ($42 per employee) by the credit for state unemployment tax.",
    "Deposits are made electronically on a monthly or semiweekly schedule, depending on the size of your past payroll tax liability.",
    "Withheld taxes are trust fund taxes: if they aren't paid, the IRS can collect them personally from the people responsible.",
  ],
  sources: [
    { label: "IRS: Publication 15 (Circular E), Employer's Tax Guide", url: "https://www.irs.gov/publications/p15" },
    { label: "IRS: About Form 941", url: "https://www.irs.gov/forms-pubs/about-form-941" },
    { label: "IRS: About Form 940", url: "https://www.irs.gov/forms-pubs/about-form-940" },
    { label: "California EDD: 2026 Calendar of Payroll Tax Rates (DE 202)", url: "https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de202.pdf" },
  ],
  content: {
    introduction: "Hiring your first employee turns you into a tax collector. Some payroll taxes come out of the employee's pay and are held by you until you pay them to the government; others are a cost the business pays on top of wages. Getting either wrong brings penalties quickly, and the withheld portion is treated more strictly than almost any other tax. This guide covers the federal payroll taxes, the main state ones, and the deposit and filing rhythm that goes with them.",
    sections: [
      {
        heading: "Taxes withheld from the employee",
        body: [
          "Federal income tax: withheld based on the employee's Form W-4 and the IRS withholding tables in Publication 15-T. The employer doesn't decide the amount; the W-4 and tables do.",
          "Social Security: 6.2% of wages, up to the 2026 wage base of $184,500. Medicare: 1.45% of all wages, with no cap. Together these are the employee's 7.65% FICA share.",
          "Additional Medicare tax: once an employee's wages from you pass $200,000 in a calendar year, you must withhold an extra 0.9% on wages above that amount. There's no employer match for this part.",
          "State and local income tax: withheld in most states, based on the state's own forms and tables. Some states also require employee contributions to disability or paid leave programs; California, for example, withholds State Disability Insurance at 1.3% of wages for 2026.",
        ],
      },
      {
        heading: "Taxes the employer pays",
        body: [
          "Employer FICA: a matching 6.2% Social Security (up to the same wage base) and 1.45% Medicare. On a $60,000 salary, that's $4,590 a year on top of wages.",
          "Federal unemployment tax (FUTA): 6% of the first $7,000 of each employee's wages. Employers that pay their state unemployment tax on time get a credit of up to 5.4%, leaving a net rate of 0.6%, or $42 per employee per year.",
          "In credit-reduction states, the FUTA credit is reduced because the state has an outstanding federal unemployment loan, and employers there pay more. For 2025, California's credit reduction was 1.2%. The 2026 list is set after November 10, 2026; check Schedule A of Form 940 when you file.",
          "State unemployment insurance (SUI or SUTA): paid by the employer in almost every state, at a rate assigned to your business on a wage base the state sets. New employers get a standard rate until they build a claims history. A few states also charge the employee a small share. See our [SUTA guide](/blogs/us-suta-state-unemployment-tax) for 2026 wage bases and registration.",
        ],
        tip: "Budget about 8% to 10% on top of gross wages for employer payroll taxes before benefits and workers' compensation insurance. The exact figure depends on your state's unemployment rate and wage base.",
      },
      {
        heading: "How deposits work",
        body: [
          "Federal payroll taxes (withheld income tax plus both halves of FICA) are deposited electronically, usually through EFTPS or your payroll provider. Your deposit schedule is set by your total tax liability during a lookback period (the four quarters ending June 30 of the prior year).",
          "Monthly depositors (liability of $50,000 or less in the lookback period) deposit each month's taxes by the 15th of the following month. Semiweekly depositors (more than $50,000) deposit within a few days of each payday: by Wednesday for paydays Wednesday to Friday, by Friday for paydays Saturday to Tuesday. If you accumulate $100,000 or more on any day, it's due the next business day.",
          "New employers are generally monthly depositors in their first year. Very small employers with $2,500 or less of liability for a quarter can pay with the quarterly return instead.",
          "FUTA is deposited quarterly once the undeposited amount exceeds $500; otherwise it rolls forward to the next quarter or is paid with Form 940.",
        ],
      },
      {
        heading: "The forms",
        body: [
          "Form 941: quarterly return reporting wages, withholding and FICA (see [Form 941 vs Form 940](/blogs/us-form-941-vs-940)), due April 30, July 31, October 31 and January 31. Small employers the IRS has notified may file Form 944 annually instead.",
          "Form 940: annual FUTA return, due January 31 (February 10 if all FUTA was deposited on time).",
          "Forms W-2 and W-3: W-2s go to employees and copies to the Social Security Administration by January 31. Contractors get a Form 1099-NEC instead; see our guide to [W-2 vs 1099 income](/blogs/us-w2-vs-1099-income-taxes) for the difference.",
          "State returns: quarterly wage and withholding reports and unemployment returns, on each state's own schedule. Our [business tax deadlines guide](/blogs/us-business-tax-deadlines) puts the federal dates in one calendar.",
        ],
      },
      {
        heading: "Trust fund taxes and penalties",
        body: [
          "Income tax and FICA withheld from employees are trust fund taxes: you hold the employee's money until you deposit it. If a business falls behind, the IRS can assess the trust fund recovery penalty, equal to 100% of the unpaid trust fund taxes, personally against owners, officers or anyone responsible for paying them who willfully failed to do so. Our [trust fund recovery penalty guide](/blogs/us-trust-fund-recovery-penalty) explains who counts as responsible.",
          "Separately, late deposits carry failure-to-deposit penalties of 2% to 15% depending on how late, and late returns carry their own penalties. Using payroll money to cover other bills during a cash crunch is one of the costliest mistakes a small business can make.",
        ],
      },
      {
        heading: "Owners on payroll",
        body: [
          "Sole proprietors and partners aren't employees of their own business; they pay [self-employment tax](/blogs/us-self-employment-tax) instead. S corporation and C corporation owners who work in the business are employees, and their wages go through payroll like anyone else's. Our [S corp owner payroll guide](/blogs/us-s-corp-owner-payroll) covers that setup, and our [first employee checklist](/blogs/us-first-employee-payroll-checklist) covers registrations and paperwork for a first hire.",
        ],
      },
    ],
    faq: [
      {
        question: "How much does an employer pay in payroll taxes?",
        answer: "At least 7.65% of wages for Social Security and Medicare (6.2% stops at the $184,500 wage base in 2026), plus FUTA of usually $42 per employee and state unemployment tax at the rate your state assigns.",
      },
      {
        question: "What is the FUTA tax rate for 2026?",
        answer: "6% on the first $7,000 of each employee's wages, reduced to 0.6% for employers that receive the full 5.4% credit for paying state unemployment tax. Employers in credit-reduction states pay more.",
      },
      {
        question: "When are payroll taxes due?",
        answer: "Monthly depositors pay by the 15th of the next month; semiweekly depositors pay within a few days of each payday. Form 941 is filed quarterly and Form 940 annually.",
      },
      {
        question: "Who is responsible if withheld payroll taxes aren't paid?",
        answer: "The business, and personally any responsible person who willfully failed to pay them, through the trust fund recovery penalty equal to the unpaid withheld taxes.",
      },
    ],
  },
};
