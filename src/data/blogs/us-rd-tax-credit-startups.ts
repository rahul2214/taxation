import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const rdTaxCreditStartupsPost: BlogPost = {
  id: "106",
  slug: "us-rd-tax-credit-startups",
  title: "R&D Tax Credit and Research Expensing for Small Businesses and Startups",
  excerpt: "Software companies, manufacturers and product startups often qualify for the federal research credit, and since 2025 can again deduct US research costs immediately. What qualifies, how the credit is calculated, the $500,000 payroll tax offset for startups, and the 2025 law changes.",
  category: "Small Business",
  tags: ["R&D Tax Credit", "Research Credit", "Section 174A", "Startups", "Payroll Tax Offset", "Form 6765"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-small-business-tax-credits",
    "us-c-corporation-taxes",
    "us-net-operating-loss",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "R&D Tax Credit and Research Expensing for Startups",
    metaDescription: "The R&D tax credit for startups: the four-part test, credit methods, the $500,000 payroll tax offset and the 2025 return to research expensing.",
    keywords: [
      "r&d tax credit",
      "research and development tax credit small business",
      "r&d payroll tax credit startup",
      "section 174a",
      "form 6765",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "The research credit rewards spending on developing new or improved products, processes and software, including wages, supplies and 65% of contract research.",
    "Since the 2025 tax law, domestic research costs can again be deducted in full in the year paid (Section 174A), instead of amortized over five years.",
    "Startups with under $5 million of gross receipts and no receipts more than five years ago can apply up to $500,000 of credit a year against employer payroll taxes.",
    "Claims need contemporaneous documentation by project, and the IRS requires detailed information on Form 6765.",
  ],
  sources: [
    { label: "IRS: Research credit", url: "https://www.irs.gov/businesses/research-credit" },
    { label: "IRS: About Form 6765, Credit for Increasing Research Activities", url: "https://www.irs.gov/forms-pubs/about-form-6765" },
    { label: "RSM: OBBBA restores favorable tax treatment of domestic R&D expenses", url: "https://rsmus.com/insights/services/business-tax/obbba-tax-research-development.html" },
    { label: "NYSSCPA: R&D credits after OBBBA", url: "https://nysscpa.org/news/1049279-rd-credits-after-obbba-how-cpa-firms-should-handle-prior-year-filings-and-current-year-claims-2026-02-01" },
  ],
  content: {
    introduction: "The research credit isn't only for labs. A software startup building its product, a manufacturer improving a production process, or an engineering firm designing a new component can all qualify. The credit is worth a meaningful share of qualifying spending, and early-stage companies with no income tax can use part of it against payroll taxes. The 2025 tax law also ended the requirement to spread research costs over five years, which had raised taxes for many small companies.",
    sections: [
      {
        heading: "What qualifies: the four-part test",
        body: [
          "Permitted purpose: the work aims to create a new or improved product, process, software, technique, formula or invention, improving its function, performance, reliability or quality.",
          "Technological in nature: it relies on engineering, physical or biological sciences, or computer science.",
          "Elimination of uncertainty: at the start, you're uncertain about the capability, method or appropriate design.",
          "Process of experimentation: you evaluate alternatives through modeling, simulation, testing or trial and error.",
          "Excluded: research after commercial production begins, adapting an existing product for a customer, market research, routine quality testing, and research funded by someone else who bears the risk.",
        ],
      },
      {
        heading: "What costs count",
        body: [
          "Qualified research expenses are wages for employees performing, directly supervising or directly supporting the research; supplies used in the research; computer rental or cloud costs for research in some cases; and 65% of amounts paid to US contractors for qualified research (75% for qualified research consortia).",
          "Since the 2025 law, the expenses must also be domestic research expenditures under Section 174A to count toward the credit. Research performed outside the US doesn't qualify.",
        ],
      },
      {
        heading: "How the credit is calculated",
        body: [
          "Regular credit: 20% of current qualified expenses above a base amount derived from historical spending relative to gross receipts. It can be complex for older companies.",
          "Alternative simplified credit (ASC): 14% of current expenses above 50% of the average for the prior three years, or 6% of current expenses if there were none in any of those years. Most small companies use the ASC.",
          "Under the reduced-credit election, the credit is cut to 79% of the computed amount so that research deductions don't have to be reduced. Model both choices, especially for pass-throughs whose owners pay more than 21%.",
        ],
      },
      {
        heading: "The payroll tax offset for startups",
        body: [
          "Qualified small businesses, with gross receipts under $5 million for the year and no gross receipts before the five-year period ending with that year, can elect to apply up to $500,000 of research credit a year against the employer share of payroll taxes. Up to $250,000 offsets Social Security and the rest Medicare.",
          "The election is made on a timely filed original return (Form 6765), and the credit is used on Form 941 starting with the first quarter after the return is filed. This makes the credit valuable to pre-revenue startups that owe no income tax.",
        ],
        tip: "Keep project records as you go: a list of projects, the technical uncertainty each addressed, the people who worked on them and their time, and test results or design iterations. Reconstructing this after the fact is the most common reason claims are reduced.",
      },
      {
        heading: "Research expensing after the 2025 law",
        body: [
          "From 2022 through 2024, research costs had to be capitalized and amortized over five years (fifteen for foreign research), which raised taxable income sharply for many startups. The One Big Beautiful Bill Act created Section 174A, restoring immediate deduction of domestic research costs for tax years beginning after December 31, 2024. Foreign research is still amortized over fifteen years.",
          "Small businesses (average gross receipts of $31 million or less) could elect to apply the change retroactively to 2022 through 2024 by amending those returns; that election window ran for about a year after enactment. Other taxpayers can deduct their remaining unamortized 2022–2024 domestic costs over 2025 and 2026, or all in 2025.",
          "For companies with losses, the extra deductions increase [net operating loss carryforwards](/blogs/us-net-operating-loss). C corporations should also consider [QSBS](/blogs/us-qsbs-section-1202) planning alongside the credit.",
        ],
      },
      {
        heading: "Claiming the credit",
        body: [
          "The credit is claimed on Form 6765, which now requires project-level information for many taxpayers. Unused credits carry back one year and forward twenty. Many states have their own research credits. Our [small business credits guide](/blogs/us-small-business-tax-credits) covers other credits worth checking.",
        ],
      },
    ],
    faq: [
      {
        question: "Does software development qualify for the R&D tax credit?",
        answer: "Often, yes, when it involves technological uncertainty and a process of experimentation, such as developing new algorithms, architecture or features. Routine customization and maintenance usually don't qualify.",
      },
      {
        question: "Can a startup with no income use the R&D credit?",
        answer: "Yes. Qualified small businesses with under $5 million of gross receipts can apply up to $500,000 a year against employer payroll taxes.",
      },
      {
        question: "Can research costs be deducted immediately again?",
        answer: "Yes. Domestic research costs are deductible in full for tax years beginning after December 31, 2024 under Section 174A. Foreign research is still amortized over 15 years.",
      },
      {
        question: "How is the R&D credit calculated for small businesses?",
        answer: "Most use the alternative simplified credit: 14% of qualified expenses above half of the prior three years' average, or 6% if there were no expenses in any of those years.",
      },
    ],
  },
};
