import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const feieVsForeignTaxCreditPost: BlogPost = {
  id: "45",
  slug: "us-feie-vs-foreign-tax-credit",
  title: "Foreign Earned Income Exclusion vs Foreign Tax Credit: Which Saves More?",
  excerpt: "US expats can exclude up to $132,900 of foreign earnings for 2026 or claim a credit for foreign tax paid. How each works, worked comparisons for low-tax and high-tax countries, the child tax credit catch and when to combine them.",
  category: "IRS Updates",
  tags: ["Foreign Earned Income Exclusion", "Foreign Tax Credit", "Form 2555", "Form 1116", "US Expats", "Housing Exclusion"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-expat-tax-guide",
    "us-fbar-filing-guide",
    "us-form-3520-foreign-gifts",
  ],
  serviceSlug: "expat-tax-preparation",
  seo: {
    metaTitle: "FEIE vs Foreign Tax Credit: Which Saves US Expats More?",
    metaDescription: "Foreign earned income exclusion ($132,900 for 2026) or foreign tax credit? How each works, examples for low- and high-tax countries, and combining them.",
    keywords: [
      "feie vs foreign tax credit",
      "form 2555 vs form 1116",
      "foreign earned income exclusion",
      "foreign tax credit expats",
      "foreign housing exclusion",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The exclusion (Form 2555) removes up to $132,900 of 2026 foreign earned income from US tax. The credit (Form 1116) offsets US tax with foreign income tax you paid.",
    "In low- or no-tax countries the exclusion usually wins; in countries with tax rates above the US, the credit usually wins and builds carryovers.",
    "Claiming the exclusion rules out the refundable part of the child tax credit, which can make the credit better for families.",
    "Revoking the exclusion generally blocks it for five years, so treat the choice as long-term.",
  ],
  sources: [
    { label: "IRS: Foreign earned income exclusion", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-earned-income-exclusion" },
    { label: "IRS: Foreign tax credit", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-tax-credit" },
    { label: "IRS Publication 54: Tax Guide for US Citizens and Resident Aliens Abroad", url: "https://www.irs.gov/publications/p54" },
    { label: "IRS: Tax inflation adjustments for tax year 2026", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
  ],
  content: {
    introduction: "Americans abroad have two main ways to avoid being taxed twice on the same income: exclude their foreign earnings from US tax, or credit the foreign tax they paid against their US tax. Both are legitimate, and many expats end up with zero US tax either way, but the choice affects refundable credits, retirement contributions, carryovers and future flexibility. Here is how to compare them. For the basics of filing abroad, start with our [US expat tax guide](/blogs/us-expat-tax-guide).",
    sections: [
      {
        heading: "How the exclusion works",
        body: [
          "If your tax home is abroad and you meet the bona fide residence test or the physical presence test (330 full days abroad in a 12-month period), you can exclude up to $132,900 of foreign earned income for 2026 on Form 2555. Earned income means wages and self-employment income for work done abroad.",
          "You may also be able to exclude or deduct foreign housing costs above a base amount (16% of the exclusion limit, about $21,264 for 2026), generally up to a cap of 30% of the limit, higher in expensive cities the IRS lists.",
          "Two catches: the exclusion doesn't cover investment income, pensions or rental income, and under the stacking rule, your remaining income is taxed at the rates that would apply if the excluded income were still there.",
        ],
      },
      {
        heading: "How the credit works",
        body: [
          "The foreign tax credit on Form 1116 reduces your US tax dollar for dollar by the foreign income tax you paid or accrued on the same income, up to the US tax on that foreign income. It applies to all types of income, earned and passive, in separate categories.",
          "Unused foreign tax can generally be carried back one year and forward ten years. In a high-tax country, those carryovers build up and can shelter income in later years, for example after a move to a lower-tax country, or on investment income.",
        ],
      },
      {
        heading: "Which saves more: worked comparisons",
        body: [
          "Low- or no-tax country (for example, the UAE): an employee earning $120,000 pays little or no local income tax, so the credit offers almost nothing. The exclusion removes the whole salary from US tax. The exclusion wins clearly.",
          "High-tax country (for example, Germany or France): an employee earning $120,000 pays more local income tax than the US would charge. The credit wipes out US tax on the salary and leaves excess credits to carry forward. The exclusion would also remove the US tax, but wastes the excess foreign tax. The credit usually wins.",
          "Income above the exclusion limit: someone earning $250,000 in a moderate-tax country can exclude $132,900 and still owe US tax on the rest at higher rates because of stacking. Claiming the credit on everything, or combining the exclusion with a credit on the remaining income, is often better.",
        ],
        tip: "You can't claim a credit for foreign tax on income you've excluded. If you combine the two, the credit applies only to foreign tax on income above the exclusion and on other income such as investments.",
      },
      {
        heading: "Factors beyond the tax bill",
        body: [
          "Children: if you file Form 2555, you can't claim the refundable additional child tax credit. With the credit approach, a family can often still receive up to $1,700 per child as a refund, even with no US tax due.",
          "Retirement savings: income you exclude doesn't count as compensation for IRA contributions, so excluding all your earnings can stop you contributing to an IRA or Roth IRA. The credit approach keeps that option.",
          "State taxes: if your old state still treats you as a resident, it may not allow either the federal exclusion or the credit. See our [state income tax guide](/blogs/us-state-income-tax-guide).",
          "Self-employment tax: neither the exclusion nor the credit reduces US self-employment tax. A totalization agreement between the US and your country of residence may move social security tax to that country instead.",
        ],
      },
      {
        heading: "Changing your mind",
        body: [
          "Once you choose the exclusion, it stays in place until you revoke it. If you revoke it, you generally can't claim it again for five tax years without IRS permission. Switching from the credit to the exclusion is easier, but carryovers may be affected.",
          "The best choice can change when your income, country or family changes. Run both calculations each year, and plan the long-term route before the first year you file abroad.",
        ],
      },
    ],
    faq: [
      {
        question: "Is the foreign earned income exclusion or foreign tax credit better?",
        answer: "In low- or no-tax countries the exclusion usually saves more. In countries with higher tax rates than the US, the credit usually wins and builds carryovers. Families with children and people who want to contribute to an IRA often do better with the credit.",
      },
      {
        question: "Can I use both the FEIE and the foreign tax credit?",
        answer: "Yes, but not on the same income. You can exclude earnings up to the limit and claim the credit for foreign tax on income above the limit or on other income such as investments.",
      },
      {
        question: "What is the foreign earned income exclusion for 2026?",
        answer: "Up to $132,900 per qualifying person, plus a possible housing exclusion or deduction for foreign housing costs above a base amount.",
      },
      {
        question: "Can I claim the child tax credit if I use the FEIE?",
        answer: "You can claim the non-refundable part, but filing Form 2555 rules out the refundable additional child tax credit. Expats with children often compare this carefully against the foreign tax credit approach.",
      },
    ],
  },
};
