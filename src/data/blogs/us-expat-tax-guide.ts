import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const expatTaxGuidePost: BlogPost = {
  id: "29",
  slug: "us-expat-tax-guide",
  title: "US Expat Taxes: How to File a US Return While Living Abroad",
  excerpt: "US citizens and green card holders file every year, wherever they live. How the foreign earned income exclusion ($132,900 for 2026) and foreign tax credit work, the June 15 deadline, FBAR and Form 8938, state ties and catching up on missed years.",
  category: "IRS Updates",
  tags: ["US Expat Taxes", "Foreign Earned Income Exclusion", "Foreign Tax Credit", "FBAR", "Form 8938", "Streamlined Filing"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "10 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-tax-extension-form-4868",
    "us-state-income-tax-guide",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "expat-tax-preparation",
  seo: {
    metaTitle: "US Expat Taxes: Filing a US Return While Living Abroad",
    metaDescription: "US expat taxes for 2026: the $132,900 foreign earned income exclusion, foreign tax credit, the June 15 deadline, FBAR, Form 8938 and catching up.",
    keywords: [
      "us expat taxes",
      "american living abroad taxes",
      "expat tax return",
      "june 15 expat deadline",
      "foreign earned income exclusion 2026",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "US citizens and green card holders are taxed on worldwide income and must file if their income is above the normal threshold, wherever they live.",
    "For 2026 you can exclude up to $132,900 of foreign earned income, or claim a credit for foreign income tax paid, and sometimes combine the two.",
    "If you live abroad on April 15, 2027, you automatically have until June 15, 2027 to file, but interest on unpaid tax runs from April 15.",
    "Foreign accounts above $10,000 in total need an FBAR, and larger foreign assets need Form 8938. Penalties for missing them are severe.",
  ],
  sources: [
    { label: "IRS: US citizens and residents abroad", url: "https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad" },
    { label: "IRS: Tax inflation adjustments for 2026 (foreign earned income exclusion)", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
    { label: "IRS Publication 54: Tax Guide for US Citizens and Resident Aliens Abroad", url: "https://www.irs.gov/publications/p54" },
    { label: "FinCEN: Report of Foreign Bank and Financial Accounts (FBAR)", url: "https://www.fincen.gov/report-foreign-bank-and-financial-accounts" },
    { label: "IRS: Streamlined filing compliance procedures", url: "https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures" },
  ],
  content: {
    introduction: "The United States taxes its citizens and green card holders on their worldwide income, wherever they live. Moving abroad doesn't end your US filing obligation; it changes how your return looks. For most expats, careful use of the foreign earned income exclusion and the foreign tax credit means little or no US tax is due. But the reporting rules for foreign accounts are strict, and the penalties for missing them can be larger than the tax itself.",
    sections: [
      {
        heading: "Who has to file",
        body: [
          "You must file a US return if your worldwide gross income is above the normal filing threshold for your status (for 2026, generally your standard deduction: $16,100 single or $32,200 married filing jointly), or if you have $400 or more of net self-employment income. Foreign income counts in full, before any exclusion.",
          "This applies to US citizens, including those born abroad to American parents who may never have lived in the US, and to green card holders until the green card is formally given up. Non-US citizens who are not residents file differently; see [Form 1040-NR explained](/blogs/us-form-1040nr-nonresident-return).",
        ],
      },
      {
        heading: "Foreign earned income exclusion",
        body: [
          "For 2026 you can exclude up to $132,900 of foreign earned income (wages or self-employment income for work done abroad) on Form 2555. A married couple who both work abroad can each exclude up to that amount. You may also be able to exclude or deduct part of your foreign housing costs.",
          "To qualify, your tax home must be in a foreign country and you must meet either the bona fide residence test (a full calendar year of residence abroad) or the physical presence test (330 full days in foreign countries in any 12-month period).",
          "Limits to know: the exclusion covers earned income only, not investment income, pensions or rent. It doesn't reduce self-employment tax. And excluded income still pushes your remaining income into higher tax brackets.",
        ],
      },
      {
        heading: "Foreign tax credit",
        body: [
          "Instead of excluding income, you can claim a dollar-for-dollar credit on Form 1116 for income tax you paid to another country on the same income. Unused credits can generally be carried back one year and forward ten.",
          "In countries with tax rates higher than the US, the credit often eliminates US tax completely and leaves carryovers, and it can cover investment income and pensions, which the exclusion can't. It can also keep you eligible for the refundable part of the child tax credit, which the exclusion rules out. Many expats should compare both approaches every year; see [FEIE vs foreign tax credit](/blogs/us-feie-vs-foreign-tax-credit).",
        ],
        tip: "Revoking the foreign earned income exclusion after using it generally stops you from claiming it again for five years without IRS permission. Choose with the long term in mind.",
      },
      {
        heading: "Deadlines for Americans abroad",
        body: [
          "If on April 15, 2027 you live outside the US and Puerto Rico and your main place of work is abroad, you automatically get until June 15, 2027 to file your 2026 return and pay. Attach a statement explaining that you qualify. Interest on any tax due still runs from April 15.",
          "You can extend further to October 15, 2027 with [Form 4868](/blogs/us-tax-extension-form-4868), or request more time on Form 2350 if you are waiting to meet the bona fide residence or physical presence test.",
        ],
      },
      {
        heading: "FBAR and Form 8938",
        body: [
          "FBAR (FinCEN Form 114): if the combined maximum balances of your foreign financial accounts exceeded $10,000 at any time during 2026, you must file an FBAR online with FinCEN, separately from your tax return. It is due April 15, 2027, with an automatic extension to October 15, 2027. Accounts you have signature authority over, such as an employer's account, can count.",
          "Form 8938 (FATCA): filed with your tax return if your specified foreign financial assets are above the thresholds. For taxpayers living abroad, generally more than $200,000 on the last day of the year or $300,000 at any time ($400,000 and $600,000 for married couples filing jointly). Many people need both forms for the same accounts. See our [FBAR filing guide](/blogs/us-fbar-filing-guide).",
          "Foreign pensions, mutual funds and companies can bring extra forms, such as Form 8621 for foreign investment funds (PFICs) or Form 5471 for foreign companies you control. These are common sources of surprise for expats.",
        ],
      },
      {
        heading: "State taxes, Social Security and catching up",
        body: [
          "Your old state may still treat you as a resident if you keep a home, driver's license or other strong ties there, and some states are known for doing so. Cutting ties clearly before you leave matters; see our [state income tax guide](/blogs/us-state-income-tax-guide).",
          "If you work abroad for a foreign employer, totalization agreements between the US and many countries decide which country's social security system you pay into, to avoid paying both.",
          "If you've fallen behind, the IRS Streamlined Foreign Offshore Procedures let eligible expats whose failure was non-willful catch up by filing the last three years of returns and six years of FBARs, generally without the usual penalties. Speak to a professional before filing anything, because eligibility depends on facts such as days abroad and whether the IRS has already contacted you. Americans considering giving up citizenship should read our guide to the [exit tax and Form 8854](/blogs/us-exit-tax-form-8854) first.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I have to pay US taxes if I live abroad?",
        answer: "You must file if your worldwide income is above the filing threshold. Many expats owe little or no US tax after the foreign earned income exclusion (up to $132,900 for 2026) or the foreign tax credit, but the return still has to be filed.",
      },
      {
        question: "When is the US tax deadline for expats?",
        answer: "If you live and work outside the US on April 15, 2027, you have an automatic extension to June 15, 2027 to file and pay your 2026 return, with interest on unpaid tax from April 15. Form 4868 extends filing to October 15, 2027.",
      },
      {
        question: "Do I need to file an FBAR?",
        answer: "Yes, if the combined maximum balances of your foreign financial accounts were more than $10,000 at any time during the year. The FBAR is filed online with FinCEN, due April 15 with an automatic extension to October 15.",
      },
      {
        question: "Is it better to use the foreign earned income exclusion or the foreign tax credit?",
        answer: "It depends on the tax rate where you live, the type of income and whether you have children. The credit usually wins in higher-tax countries and covers investment income; the exclusion often wins in low-tax countries. Compare both before choosing.",
      },
    ],
  },
};
