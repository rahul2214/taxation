import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const sutaStateUnemploymentTaxPost: BlogPost = {
  id: "93",
  slug: "us-suta-state-unemployment-tax",
  title: "State Unemployment Tax (SUTA): Rates and Registration",
  excerpt: "Every employer pays state unemployment tax on employees' wages up to a state wage base. How SUTA rates are set, the 2026 wage bases from $7,000 to $78,200, new employer rates, registration, quarterly reports, and how SUTA affects your federal FUTA credit.",
  category: "State Taxes",
  tags: ["SUTA", "State Unemployment Tax", "SUI", "Payroll Taxes", "Employer Registration", "FUTA Credit"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-payroll-taxes-explained",
    "us-form-941-vs-940",
    "us-s-corp-owner-payroll",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "SUTA Tax: State Unemployment Rates and Registration",
    metaDescription: "SUTA explained: how state unemployment rates are set, 2026 wage bases from $7,000 to $78,200, new employer rates, registration and the FUTA credit.",
    keywords: [
      "suta tax",
      "state unemployment tax",
      "suta wage base 2026",
      "new employer suta rate",
      "suta registration",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "SUTA (or SUI) is a state payroll tax that funds unemployment benefits. Employers pay it in every state; a few states also take a small employee contribution.",
    "Tax is your assigned rate times each employee's wages up to the state wage base, which ranges from $7,000 to $78,200 (Washington) in 2026.",
    "New employers get a standard rate until they build a claims history; experienced rates rise or fall with former employees' claims.",
    "Paying SUTA on time is what earns the 5.4% credit that reduces federal unemployment tax to 0.6%.",
  ],
  sources: [
    { label: "US Department of Labor: State unemployment insurance tax information", url: "https://oui.doleta.gov/unemploy/statelaws.asp" },
    { label: "EY Tax News: 2026 state unemployment insurance taxable wage bases", url: "https://taxnews.ey.com/news/2026-0124-2026-state-unemployment-insurance-taxable-wage-bases" },
    { label: "Experian Employer Services: 2026 unemployment tax changes", url: "https://www.experian.com/blogs/employer-services/2026-unemployment-tax-changes/" },
    { label: "IRS: About Form 940", url: "https://www.irs.gov/forms-pubs/about-form-940" },
  ],
  content: {
    introduction: "Alongside federal unemployment tax, every state runs its own unemployment insurance program, funded mostly by a tax on employers. For a small business, state unemployment tax is usually a larger cost than the federal version, and it's the one with the most variation: each state sets its own wage base, rate schedule and rules. Here's how it works and how to get set up.",
    sections: [
      {
        heading: "How SUTA is calculated",
        body: [
          "The formula is simple: your assigned rate multiplied by each employee's wages up to the state's taxable wage base for the year. Once an employee's wages pass the wage base, you stop paying SUTA on them until January.",
          "Example: a new employer in Arizona with a 2% rate and an $8,000 wage base pays $160 per employee for the year, however much each earns. In a high-wage-base state, the same rate costs much more.",
          "SUTA is generally paid by employers only. Alaska, New Jersey and Pennsylvania also require small employee contributions, which are withheld from pay.",
        ],
      },
      {
        heading: "Wage bases for 2026",
        body: [
          "State wage bases range from the federal minimum of $7,000 up to $78,200 in Washington, the highest for 2026 (up from $72,800). Other examples: Oregon $56,700 and Wyoming $33,800, while several states, including Arizona, stay at $8,000.",
          "Many states index their wage bases to average wages, so they change each year. Check your state's figure every January and make sure your payroll system has it.",
        ],
      },
      {
        heading: "How your rate is set",
        body: [
          "New employers: most states assign a standard new-employer rate, sometimes higher for construction businesses, until you have enough history (often two to three years). California's new employer rate is 3.4%, for example; others are lower.",
          "Experienced employers: rates are based on your experience rating, generally how much former employees have drawn in benefits compared with your taxable payroll. Fewer claims mean a lower rate. States publish rate ranges from a fraction of a percent to around 10% for the highest-claim employers.",
          "Surcharges and fund conditions: states whose unemployment funds are low may add surcharges or move to higher rate schedules, which can raise rates across the board.",
          "Your state mails a rate notice each year, usually in December or January. Check it and appeal promptly if it looks wrong, for example if it includes claims from people who never worked for you.",
        ],
        tip: "Respond to every unemployment claim notice from your state on time. Uncontested claims from employees who quit or were fired for misconduct can raise your rate for years.",
      },
      {
        heading: "Registration and filing",
        body: [
          "Register with your state's unemployment or workforce agency as soon as you hire your first employee in that state; many states require registration within a few weeks of paying wages. If you have employees working in several states, wages are generally reported to the state where the work is localized.",
          "Most states require quarterly wage reports listing each employee's wages and quarterly tax payments, due the month after the quarter ends. New hires must also be reported to the state new hire registry, usually within 20 days.",
          "S corporation officers on payroll are generally covered employees, though some states let certain corporate officers opt out; see our [S corp owner payroll guide](/blogs/us-s-corp-owner-payroll).",
        ],
      },
      {
        heading: "SUTA and the FUTA credit",
        body: [
          "Federal unemployment tax is 6% of the first $7,000 of each employee's wages, but you get a credit of up to 5.4% for state unemployment tax paid on time, reducing FUTA to 0.6%. Late SUTA payments reduce the credit, and employers in credit-reduction states pay more. Form 940 reconciles this each year; see [Form 941 vs Form 940](/blogs/us-form-941-vs-940).",
          "Avoid SUTA dumping: shifting employees to a new entity to get a lower rate is prohibited, and states penalize it.",
          "For the full picture of payroll costs, see our [payroll taxes explained guide](/blogs/us-payroll-taxes-explained).",
        ],
      },
    ],
    faq: [
      {
        question: "What is SUTA tax?",
        answer: "State unemployment tax, paid by employers (and in a few states partly by employees) on wages up to a state wage base to fund unemployment benefits.",
      },
      {
        question: "What is the highest SUTA wage base in 2026?",
        answer: "Washington's, at $78,200. State wage bases range from $7,000 upward.",
      },
      {
        question: "How is a new employer's SUTA rate set?",
        answer: "Most states assign a standard new-employer rate until the business has enough claims history for an experience-based rate, usually after two to three years.",
      },
      {
        question: "How does SUTA affect FUTA?",
        answer: "Paying state unemployment tax on time earns a credit of up to 5.4% against the 6% FUTA rate, reducing it to 0.6% in most states.",
      },
    ],
  },
};
