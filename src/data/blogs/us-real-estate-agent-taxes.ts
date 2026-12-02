import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const realEstateAgentTaxesPost: BlogPost = {
  id: "102",
  slug: "us-real-estate-agent-taxes",
  title: "Real Estate Agent Taxes: Deductions and Quarterly Payments",
  excerpt: "Most real estate agents are self-employed for tax purposes, so commissions come without withholding. How agents are taxed, the deductions that matter most, mileage and marketing records, quarterly estimated payments, and when an S corporation makes sense.",
  category: "Small Business",
  tags: ["Real Estate Agents", "Realtor Taxes", "Self-Employed", "Quarterly Taxes", "Mileage Deduction", "Commission Income"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-quarterly-estimated-taxes",
    "us-business-vehicle-deduction",
    "llc-vs-scorp-tax-savings-guide",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Real Estate Agent Taxes: Deductions and Quarterly Payments",
    metaDescription: "How real estate agents are taxed: nonemployee status, top deductions, 2026 mileage rates, quarterly estimated payments and when an S corp makes sense.",
    keywords: [
      "real estate agent tax deductions",
      "realtor taxes",
      "real estate agent quarterly taxes",
      "real estate agent mileage deduction",
      "real estate agent s corp",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Licensed agents paid by commission under a written contract are statutory nonemployees: self-employed for tax, reporting income on Schedule C and paying self-employment tax.",
    "Big deductions include vehicle use, brokerage and MLS fees, licensing and E&O insurance, marketing and staging, and a home office if you qualify.",
    "With no withholding, agents generally need quarterly estimated payments; uneven commissions can use the annualized method.",
    "Real estate brokerage isn't a specified service business, so agents can claim the qualified business income deduction without the high-income service limits.",
  ],
  sources: [
    { label: "IRS: Real estate tax center", url: "https://www.irs.gov/businesses/small-businesses-self-employed/real-estate-tax-center" },
    { label: "IRS: Statutory employees and nonemployees (Publication 15-A)", url: "https://www.irs.gov/publications/p15a" },
    { label: "IRS: Form 1040-ES, Estimated Tax for Individuals", url: "https://www.irs.gov/forms-pubs/about-form-1040-es" },
  ],
  content: {
    introduction: "Real estate agents run a business even when they work under a brokerage's name. Commissions arrive without tax taken out, expenses are high and irregular, and income can swing widely from quarter to quarter. Getting deductions right and paying estimated taxes on time make the difference between a manageable April and a painful one.",
    sections: [
      {
        heading: "How agents are taxed",
        body: [
          "The tax code treats licensed real estate agents as statutory nonemployees if substantially all their pay is tied to sales or output (commissions) rather than hours, and they have a written contract saying they won't be treated as employees for tax. That describes most agents.",
          "The result: the brokerage issues a Form 1099-NEC, not a W-2. You report commissions and expenses on [Schedule C](/blogs/us-schedule-c-guide), pay income tax and [self-employment tax](/blogs/us-self-employment-tax) on the profit, and are responsible for your own tax payments.",
          "Agents who receive a salary from a brokerage, or who work as employees of a team with set hours and no commission arrangement, may be employees instead.",
        ],
      },
      {
        heading: "Deductions that matter most",
        body: [
          "Vehicle: showing homes, meeting clients and driving to closings add up. For 2026, the standard mileage rate is 72.5 cents a mile for January to June and 76 cents from July 1, or you can use actual costs times business-use percentage. Driving from home to your brokerage office can be commuting if the office is your regular workplace. See our [vehicle deduction guide](/blogs/us-business-vehicle-deduction).",
          "Brokerage and professional fees: desk fees, franchise and transaction fees, broker splits paid out, MLS and association dues, licensing and continuing education, and errors and omissions insurance.",
          "Marketing: listing photos and videos, signs, websites, online advertising, lead-generation services, mailers and staging costs you pay.",
          "Technology and office: phone (business share), CRM and e-signature software, lockbox fees, and a [home office](/blogs/us-home-office-deduction) if it's your principal place of business and used exclusively for work.",
          "Client gifts are deductible only up to $25 per recipient per year; closing gifts above that are only partly deductible. Business meals with clients are generally 50% deductible.",
        ],
        tip: "Use a mileage app and record the purpose of each trip (address shown, client name). Vehicle deductions are among the first things examiners ask agents to prove.",
      },
      {
        heading: "Quarterly estimated payments",
        body: [
          "With no withholding on commissions, you generally need to make estimated payments if you expect to owe $1,000 or more. Payments for 2026 are due April 15, June 15 and September 15, 2026, and January 15, 2027.",
          "To avoid an underpayment penalty, pay at least 90% of this year's tax or 100% of last year's tax (110% if last year's AGI exceeded $150,000) through estimates and any withholding. If most of your commissions close late in the year, the annualized income method on Form 2210 can reduce penalties for smaller early payments. Our [quarterly estimated taxes guide](/blogs/us-quarterly-estimated-taxes) has the details.",
          "A simple habit: move a fixed share of every commission check, often 25% to 30%, into a separate tax savings account.",
        ],
      },
      {
        heading: "QBI and retirement",
        body: [
          "The qualified business income deduction lets eligible owners deduct up to 20% of qualified business income. Real estate brokerage services are excluded from the specified service categories, so agents above the income thresholds aren't phased out the way consultants or lawyers are, though W-2 wage and property limits can still apply at higher incomes.",
          "A SEP IRA or solo 401(k) lets agents shelter a substantial share of a strong year's income and reduces income tax.",
        ],
      },
      {
        heading: "When an S corporation makes sense",
        body: [
          "Agents with consistently high net income sometimes form an LLC and elect S corporation status, paying themselves a reasonable salary and taking the rest as distributions free of self-employment tax. Check first that your state and brokerage allow commissions to be paid to your entity. Our [LLC vs S corp guide](/blogs/llc-vs-scorp-tax-savings-guide) runs the numbers.",
        ],
      },
    ],
    faq: [
      {
        question: "Are real estate agents self-employed for taxes?",
        answer: "Most are. Licensed agents paid by commission under a written contract are statutory nonemployees, treated as self-employed and paid on Form 1099-NEC.",
      },
      {
        question: "What can real estate agents deduct?",
        answer: "Vehicle use, brokerage and MLS fees, licensing and E&O insurance, marketing and listing costs, phone and software, client meals (generally 50%), gifts up to $25 per person, and a home office if they qualify.",
      },
      {
        question: "Do real estate agents need to pay quarterly taxes?",
        answer: "Usually yes. With no withholding on commissions, agents who expect to owe $1,000 or more should make estimated payments each quarter.",
      },
      {
        question: "Can real estate agents take the QBI deduction?",
        answer: "Yes. Real estate brokerage isn't a specified service business, so agents can claim the deduction, subject to the general limits at higher incomes.",
      },
    ],
  },
};
