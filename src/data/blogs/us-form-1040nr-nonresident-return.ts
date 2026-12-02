import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form1040NrNonresidentReturnPost: BlogPost = {
  id: "26",
  slug: "us-form-1040nr-nonresident-return",
  title: "Form 1040-NR: The Nonresident Alien Tax Return Explained",
  excerpt: "Who files Form 1040-NR, how to tell if you are a nonresident alien, how US-source income is taxed, the limited deductions and credits, treaty benefits and the April 15 or June 15, 2027 deadlines.",
  category: "IRS Updates",
  tags: ["Form 1040-NR", "Nonresident Alien", "Substantial Presence Test", "Tax Treaty", "F-1 Students", "ITIN"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "9 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-individual-tax-return-guide",
    "us-state-income-tax-guide",
    "us-llc-taxation-guide",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "Form 1040-NR Explained: Nonresident Alien Tax Return",
    metaDescription: "Who files Form 1040-NR, the substantial presence test, how US income is taxed, the India treaty deduction and the April 15 or June 15, 2027 deadlines.",
    keywords: [
      "1040-nr",
      "nonresident alien tax return",
      "1040nr due date",
      "nonresident tax filing",
      "substantial presence test",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Nonresident aliens file Form 1040-NR and report only US-source income, not worldwide income.",
    "For 2026, Form 1040-NR is due April 15, 2027 if you had wages subject to US withholding, otherwise June 15, 2027.",
    "Most nonresidents can't take the standard deduction; students and business apprentices from India can, under the US-India tax treaty.",
    "Business income is taxed at normal graduated rates; most investment income is taxed at a flat 30% unless a treaty lowers it.",
  ],
  sources: [
    { label: "IRS: Taxation of nonresident aliens", url: "https://www.irs.gov/individuals/international-taxpayers/taxation-of-nonresident-aliens" },
    { label: "IRS: Nonresident, figuring your tax", url: "https://www.irs.gov/individuals/international-taxpayers/nonresident-figuring-your-tax" },
    { label: "IRS Publication 519: US Tax Guide for Aliens", url: "https://www.irs.gov/publications/p519" },
    { label: "IRS: Substantial presence test", url: "https://www.irs.gov/individuals/international-taxpayers/substantial-presence-test" },
  ],
  content: {
    introduction: "Form 1040-NR is the federal income tax return for people who are neither US citizens nor US tax residents but have income from US sources: international students and researchers, foreign workers on short assignments, foreign investors with US rental property, and freelancers abroad with US clients in some cases. The rules differ from Form 1040 in almost every section, so the first step is confirming that you really are a nonresident.",
    sections: [
      {
        heading: "Are you a nonresident alien?",
        body: [
          "If you are not a US citizen, you are a resident alien for tax purposes if you meet either the green card test (you were a lawful permanent resident at any time in the year) or the substantial presence test. Otherwise you are a nonresident alien. See [the substantial presence test explained](/blogs/us-substantial-presence-test).",
          "You meet the substantial presence test for 2026 if you were physically present in the US on at least 31 days in 2026 and at least 183 days over three years, counting all days in 2026, one-third of the days in 2025 and one-sixth of the days in 2024.",
          "Some days don't count. Students on F, J, M or Q visas are generally exempt for their first five calendar years, and teachers and trainees on J or Q visas generally for up to two years within a six-year period. Exempt individuals file Form 8843 to claim the exemption, even if they have no income.",
        ],
        tip: "A year when you arrive or leave can be a dual-status year: resident for part, nonresident for the rest. Dual-status returns follow special rules, so get the residency start and end dates right before you file.",
      },
      {
        heading: "Who must file Form 1040-NR",
        body: [
          "You generally must file if you were a nonresident alien engaged in a trade or business in the US during the year (wages from US work count), or if you had US-source income on which the full tax wasn't withheld. You should also file to claim a refund of over-withheld tax, or to claim treaty benefits or deductions.",
          "If your only US income was investment income on which the correct 30% (or treaty) tax was fully withheld, you may not need to file.",
        ],
      },
      {
        heading: "How your income is taxed",
        body: [
          "Income effectively connected with a US trade or business, such as wages for work in the US or profit from a US business, is taxed at the same graduated rates as residents' income, after allowable deductions.",
          "Fixed or periodic income not connected with a business, such as US dividends, royalties and certain other payments, is taxed at a flat 30% on the gross amount, with no deductions, unless a tax treaty lowers the rate. Payers usually withhold this tax and report it on Form 1042-S. Interest on US bank deposits and portfolio interest are generally exempt.",
          "Foreign-source income, such as work done outside the US, generally isn't taxed. Nonresidents with US rental property can elect to treat the rent as business income, so expenses and depreciation can be deducted. Selling US property brings its own withholding; see [FIRPTA explained](/blogs/us-firpta-withholding).",
        ],
      },
      {
        heading: "Deductions, credits and filing status",
        body: [
          "Most nonresidents can't take the standard deduction. Students and business apprentices from India can, under Article 21 of the US-India tax treaty. Other nonresidents can itemize a limited set of deductions, such as state and local income taxes on effectively connected income and gifts to US charities.",
          "Filing status is usually single or married filing separately. A nonresident generally can't file a joint return, but a nonresident married to a US citizen or resident can elect to be treated as a resident and file jointly, reporting worldwide income. Credits are limited; nonresidents can't claim the earned income tax credit, and most can't claim education credits.",
          "Treaty benefits, such as exemptions for students' or researchers' income, are claimed on the return, and many treaty positions also need Form 8833. If you don't qualify for a Social Security number, you'll need an [ITIN](/blogs/us-itin-application-w7), applied for with Form W-7.",
        ],
      },
      {
        heading: "Deadlines and extensions",
        body: [
          "For the 2026 tax year: if you had wages subject to US income tax withholding, Form 1040-NR is due Thursday, April 15, 2027. If you didn't, it is due Tuesday, June 15, 2027.",
          "Form 4868 gives an automatic six-month extension to file, to October 15, 2027 or December 15, 2027 respectively, but any tax due must still be paid by the original deadline. Students and scholars with no income who only need Form 8843 file it by June 15, 2027.",
        ],
      },
      {
        heading: "Other filings to keep in mind",
        body: [
          "F-1 and J-1 students and some researchers are generally exempt from Social Security and Medicare taxes on wages while they are nonresidents; if an employer withheld them in error, ask the employer for a refund first.",
          "You may also need a state return where you worked or earned income; see our [state income tax guide](/blogs/us-state-income-tax-guide). Foreign owners of a US single-member LLC have a separate annual filing (Form 5472 with a pro forma Form 1120); see [how an LLC is taxed](/blogs/us-llc-taxation-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "When is Form 1040-NR due for 2026?",
        answer: "April 15, 2027 if you received wages subject to US income tax withholding; otherwise June 15, 2027. Form 4868 extends the filing deadline by six months but not the payment deadline.",
      },
      {
        question: "Can nonresident aliens claim the standard deduction?",
        answer: "Generally no. Students and business apprentices from India can claim it under Article 21 of the US-India tax treaty. Other nonresidents can itemize a limited set of deductions.",
      },
      {
        question: "Do F-1 students have to file a tax return?",
        answer: "Every F-1 student who is a nonresident alien files Form 8843. Students with taxable US income, such as wages or taxable scholarship amounts, also file Form 1040-NR.",
      },
      {
        question: "Can I file Form 1040-NR electronically?",
        answer: "Yes. Form 1040-NR can be e-filed through software that supports it, and the IRS recommends electronic filing. Form 8843 filed alone, with no 1040-NR, is mailed.",
      },
    ],
  },
};
