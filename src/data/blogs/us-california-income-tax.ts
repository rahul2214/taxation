import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const californiaIncomeTaxPost: BlogPost = {
  id: "34",
  slug: "us-california-income-tax",
  title: "California Income Tax: Residency, Rates and FTB Notices",
  excerpt: "California has the highest top income tax rate in the country, its own residency rules and a tax agency that looks closely at people who leave. Rates, residency, where California differs from federal law, and how to handle Franchise Tax Board notices.",
  category: "State Taxes",
  tags: ["California Income Tax", "Franchise Tax Board", "FTB Notice", "California Residency", "Leaving California", "Form 540NR"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-state-income-tax-guide",
    "remote-work-state-taxes-multi-state-guide",
    "us-new-york-income-tax",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "California Income Tax: Rates, Residency & FTB Notices",
    metaDescription: "California income tax: rates up to 13.3%, residency and the 9-month rule, part-year and nonresident returns, differences from federal law and FTB notices.",
    keywords: [
      "california income tax",
      "california tax rates",
      "ftb letter",
      "leaving california taxes",
      "california residency rules",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "California taxes income at graduated rates up to 12.3%, plus a 1% Mental Health Services Tax above $1 million of taxable income: a 13.3% top rate.",
    "Residents are taxed on all income; nonresidents on California-source income, at a rate based on their total income.",
    "California doesn't automatically follow federal changes. It taxes HSA contributions and earnings, for example.",
    "A Notice of Proposed Assessment from the Franchise Tax Board can generally be protested within 60 days.",
  ],
  sources: [
    { label: "Franchise Tax Board: Residency and tax", url: "https://www.ftb.ca.gov/file/personal/residency-status/index.html" },
    { label: "Franchise Tax Board: FTB Publication 1031, Guidelines for Determining Resident Status", url: "https://www.ftb.ca.gov/forms/misc/1031.html" },
    { label: "Tax Foundation: State individual income tax rates and brackets, 2026", url: "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/" },
    { label: "Franchise Tax Board: Respond to a letter", url: "https://www.ftb.ca.gov/help/letters/index.html" },
  ],
  content: {
    introduction: "California's income tax is administered by the Franchise Tax Board (FTB), not the IRS, and it differs from federal tax in rates, in residency rules and in many deductions. It has the highest top rate of any state, and it is well known for checking whether people who say they have moved away really have. This guide covers what California residents, newcomers and leavers need to know for 2026.",
    sections: [
      {
        heading: "California tax rates",
        body: [
          "California taxes income at nine graduated rates from 1% to 12.3%, with brackets adjusted for inflation each year. An extra 1% Mental Health Services Tax applies to taxable income above $1 million, giving the top rate of 13.3%, the highest in the country. Capital gains are taxed as ordinary income; there is no lower rate for long-term gains.",
          "Employees also pay State Disability Insurance (SDI) through payroll. Since 2024 it applies to all wages, with no cap. Compare California with other states in our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
      {
        heading: "Who is a California resident",
        body: [
          "You are a resident if you are in California for other than a temporary or transitory purpose, or if your domicile (your permanent home) is in California and you are outside the state only for a temporary purpose. Spending more than nine months of a tax year in California creates a presumption of residency.",
          "The FTB looks at the whole picture: where your home and family are, where you work, your driver's license, voter registration, vehicle registration, bank accounts, doctors and professional licenses, and where you spend your time. There is a safe harbor for California domiciliaries working outside the state under an employment-related contract for at least 546 consecutive days, with some conditions.",
        ],
      },
      {
        heading: "Part-year residents and nonresidents",
        body: [
          "If you moved in or out during the year, or earned California-source income as a nonresident, you file Form 540NR. You pay tax on income earned while a resident plus California-source income while a nonresident, such as wages for work done in California, rent from California property or income from a California business.",
          "The tax rate is calculated as if all of your income were California income, then applied to the California portion. So a high earner with a small amount of California income can still pay a high rate on it. Stock options and RSUs that vested after you left can be partly taxable in California based on the workdays you spent there.",
        ],
        tip: "Leaving California? Make the move clean and documented: sell or rent out the California home, change your driver's license, voter and vehicle registration, move your family and belongings, and keep a record of days spent in each state. These are the facts the FTB checks.",
      },
      {
        heading: "Where California differs from federal law",
        body: [
          "California doesn't automatically adopt federal tax changes; it conforms selectively. Health savings accounts are the best-known gap: contributions aren't deductible for California and the earnings are taxable each year. California also has its own standard deduction and personal credits, doesn't allow some federal depreciation methods, and, unlike the federal government, doesn't tax Social Security benefits at all.",
          "Whether California follows the new federal deductions for tips, overtime and car loan interest depends on California legislation; check the FTB's instructions for 2026 rather than assuming the federal deduction carries over. See [the federal rules for those deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
          "Businesses face their own rules: LLCs pay an $800 minimum annual tax plus a fee based on gross receipts, and S corporations pay a 1.5% franchise tax on net income with an $800 minimum.",
        ],
      },
      {
        heading: "Deadlines and FTB notices",
        body: [
          "California returns are due April 15, like federal returns. California grants an automatic six-month extension to file to October 15 without a form, but tax is still due by April 15.",
          "The FTB commonly sends a Notice of Proposed Assessment when it believes you owe more, often because of a federal change, a missing return or a residency question. You can generally protest within 60 days of the notice date; if you don't, the assessment becomes final. Letters asking you to file a return, or explain why you don't need to, should also be answered by the date given.",
          "If you changed a federal return or the IRS adjusted it, California generally expects you to report the change to the FTB within six months. For how to approach any tax letter, see [how to read an IRS letter](/blogs/us-irs-letter-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the California income tax rate?",
        answer: "Rates range from 1% to 12.3%, plus a 1% Mental Health Services Tax on taxable income above $1 million, for a top rate of 13.3%. Capital gains are taxed at the same rates.",
      },
      {
        question: "Do I have to pay California tax if I moved out?",
        answer: "You file a part-year return for the year you moved and pay California tax on income while a resident, plus California-source income afterwards, such as income from California property or equity compensation earned while working there.",
      },
      {
        question: "Does California tax Social Security?",
        answer: "No. California doesn't tax Social Security benefits.",
      },
      {
        question: "How long do I have to respond to an FTB Notice of Proposed Assessment?",
        answer: "Generally 60 days from the notice date to file a protest. After that, the assessment becomes final and collection can begin.",
      },
    ],
  },
};
