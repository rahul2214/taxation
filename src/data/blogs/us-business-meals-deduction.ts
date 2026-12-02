import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const businessMealsDeductionPost: BlogPost = {
  id: "50",
  slug: "us-business-meals-deduction",
  title: "Business Meals and Entertainment: What Is Still Deductible",
  excerpt: "Client meals are still 50% deductible, entertainment isn't deductible at all, and from 2026 most meals employers provide on-site for their own convenience are fully non-deductible. A clear guide to the 0%, 50% and 100% categories and the records you need.",
  category: "Small Business",
  tags: ["Business Meals", "Meals and Entertainment", "Section 274", "Employee Meals", "Company Events", "Recordkeeping"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "top-10-small-business-tax-deductions-checklist",
    "us-small-business-tax-guide",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Business Meals Deduction 2026: What's Still Deductible",
    metaDescription: "Business meals rules for 2026: 50% client meals, no deduction for entertainment, new limits on employer-provided meals, and the 100% exceptions.",
    keywords: [
      "business meals deduction",
      "meals and entertainment deduction 2026",
      "are business meals deductible",
      "employer provided meals 2026",
      "client dinner deduction",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Meals with clients, prospects and colleagues for business, and meals while traveling for business, remain 50% deductible.",
    "Entertainment, such as sports tickets, concerts and golf, is not deductible, even with a client.",
    "From January 1, 2026, meals provided to employees for the employer's convenience or in a company cafeteria are generally not deductible at all.",
    "Some meals stay 100% deductible: company parties for all staff, meals treated as taxable pay, and food sold to customers.",
  ],
  sources: [
    { label: "IRS Publication 463: Travel, Gift, and Car Expenses", url: "https://www.irs.gov/publications/p463" },
    { label: "IRS Publication 15-B: Employer's Tax Guide to Fringe Benefits", url: "https://www.irs.gov/publications/p15b" },
  ],
  content: {
    introduction: "Meals and entertainment are one of the most misunderstood deductions. The rules have changed several times since 2018, and the most recent change took effect on January 1, 2026, removing the deduction for many meals businesses provide to their own staff. Here's what is fully, partly or not at all deductible now.",
    sections: [
      {
        heading: "50% deductible: business meals",
        body: [
          "Food and drinks are 50% deductible when there's a clear business purpose, the cost isn't lavish or extravagant, you or an employee is present, and the meal is with a current or potential client, customer, consultant or business contact. Meals during business travel away from home are also 50% deductible, as are per diem meal allowances.",
          "Team working lunches during a business meeting are generally 50% deductible too. Delivery charges, tax and tips are part of the meal cost.",
        ],
        tip: "For each meal, note who was there, their business relationship and what was discussed. A receipt plus a one-line note in your bookkeeping app is usually enough.",
      },
      {
        heading: "0% deductible: entertainment",
        body: [
          "Since 2018, entertainment, amusement and recreation are not deductible, even when the purpose is clearly business: sports and concert tickets, golf, theater, hunting trips, and club dues for business, social or athletic clubs.",
          "Food bought at an entertainment event can still be 50% deductible if it's purchased separately from the entertainment, or shown separately on the invoice. If it's included in a ticket price with no breakdown, none of it is deductible.",
        ],
      },
      {
        heading: "New for 2026: employer-provided meals",
        body: [
          "From January 1, 2026, employers can't deduct the cost of meals provided to employees for the employer's convenience on business premises, or of food in an employer-operated eating facility such as a company cafeteria. Before 2026 many of these were 50% deductible.",
          "That covers, for example, meals provided so staff can stay on site during busy periods, emergencies or short breaks. The employee still isn't taxed on them, but the employer loses the deduction. There are narrow exceptions, including meals on certain fishing vessels and in fish processing facilities and on some oil and gas platforms, and food sold to employees at full price.",
          "Snacks and coffee provided in the office are also affected where they're treated as a de minimis fringe benefit, so review how your business classifies office food.",
        ],
      },
      {
        heading: "Still 100% deductible",
        body: [
          "Recreational and social events for all employees, such as a holiday party or summer picnic, open to staff generally rather than only to owners or highly paid employees. Meals included in an employee's taxable wages. Food and drinks made available to the general public, for example at a promotional event or in a showroom. Meals sold to customers, as in a restaurant.",
          "If you're self-employed, your own everyday meals aren't deductible at all; only meals with business contacts or while traveling qualify, at 50%.",
        ],
      },
      {
        heading: "Records and bookkeeping",
        body: [
          "Set up separate expense categories for 50% meals, 100% meals and non-deductible entertainment, so the split is done as you go rather than at year-end. Keep receipts, and note the attendees and the business purpose.",
          "For other deductions small businesses often miss, see our [small business deductions checklist](/blogs/top-10-small-business-tax-deductions-checklist), and for freelancers, the [20 self-employed deductions](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "Are business meals 100% deductible in 2026?",
        answer: "No. Business meals with clients and meals while traveling remain 50% deductible. Only specific categories, such as company parties for all employees or meals treated as taxable pay, are 100% deductible.",
      },
      {
        question: "Can I deduct taking a client to a game?",
        answer: "Not the tickets: entertainment isn't deductible. Food and drinks bought separately at the event can be 50% deductible if the business requirements are met.",
      },
      {
        question: "Are meals provided to employees deductible in 2026?",
        answer: "Generally not if they're provided for the employer's convenience on its premises or in a company cafeteria; those became non-deductible from January 1, 2026. Meals included in employees' taxable wages and company-wide social events remain deductible.",
      },
      {
        question: "What records do I need for meal deductions?",
        answer: "A receipt showing the amount, date and place, plus who attended, their business relationship and the business purpose. Note it at the time rather than reconstructing it later.",
      },
    ],
  },
};
