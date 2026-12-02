import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const rothConversionPost: BlogPost = {
  id: "116",
  slug: "us-roth-conversion",
  title: "Roth Conversion: When It Makes Sense and How It Is Taxed",
  excerpt: "Converting a traditional IRA or 401(k) to a Roth means paying tax now for tax-free income later. How conversions are taxed, the pro-rata rule, the five-year rules, side effects on Medicare and other benefits, and the situations where converting usually pays off.",
  category: "Retirement & Planning",
  tags: ["Roth Conversion", "Roth IRA", "Traditional IRA", "Retirement Planning", "Pro-Rata Rule", "Tax Brackets"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "backdoor-roth-ira-high-earner-guide",
    "us-year-end-tax-planning-individuals",
    "us-social-security-taxable",
  ],
  serviceSlug: "retirement-estate-tax-planning",
  seo: {
    metaTitle: "Roth Conversion: When It Makes Sense and How It's Taxed",
    metaDescription: "How Roth conversions are taxed: ordinary income, the pro-rata rule, two five-year rules, Medicare and benefit side effects, and when converting pays off.",
    keywords: [
      "roth conversion",
      "should i do a roth conversion",
      "roth conversion tax",
      "pro rata rule roth conversion",
      "roth conversion five year rule",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "The pre-tax amount you convert is taxed as ordinary income in the year of conversion; there's no 10% penalty on the conversion itself.",
    "Conversions usually make sense when your tax rate now is lower than you expect it to be later, such as early retirement years or a low-income year.",
    "Conversions can't be undone, and the extra income can raise Medicare premiums, Social Security taxation and other income-tested costs.",
    "Each conversion starts its own five-year clock for penalty-free withdrawal of the converted amount before age 59½.",
  ],
  sources: [
    { label: "IRS: Retirement plans FAQs regarding IRAs (rollovers and Roth conversions)", url: "https://www.irs.gov/retirement-plans/retirement-plans-faqs-regarding-iras-rollovers-and-roth-conversions" },
    { label: "IRS: Publication 590-A, Contributions to IRAs", url: "https://www.irs.gov/publications/p590a" },
    { label: "IRS: Publication 590-B, Distributions from IRAs", url: "https://www.irs.gov/publications/p590b" },
  ],
  content: {
    introduction: "A Roth conversion moves money from a traditional IRA or pre-tax 401(k) into a Roth account. You pay income tax on the converted amount now, and in exchange, future growth and qualified withdrawals are tax-free, and Roth IRAs have no required minimum distributions for the owner. Whether it's worth it comes down to comparing your tax rate today with your expected rate later, plus some side effects that are easy to overlook.",
    sections: [
      {
        heading: "How a conversion is taxed",
        body: [
          "The pre-tax portion of the amount converted is added to your income for the year and taxed at ordinary rates. It can push you into a higher bracket, so many people convert in slices, filling up a bracket each year.",
          "There's no 10% early withdrawal penalty on the conversion itself, regardless of age, as long as the money goes into the Roth. Paying the tax from the converted funds, rather than from other savings, reduces the benefit and, under 59½, the amount withheld can be subject to the penalty.",
          "Conversions can't be undone; recharacterizing a conversion has not been allowed since 2018.",
        ],
      },
      {
        heading: "The pro-rata rule",
        body: [
          "If you have both pre-tax and after-tax (nondeductible) money in your traditional, SEP and SIMPLE IRAs, any conversion is treated as coming proportionally from each. You can't convert only the after-tax part. The calculation uses your total IRA balances on December 31 of the conversion year, on Form 8606.",
          "Money in a 401(k) isn't counted, so rolling pre-tax IRA money into an employer 401(k) before converting can isolate after-tax basis. That's the basis of the [backdoor Roth](/blogs/backdoor-roth-ira-high-earner-guide) strategy for high earners.",
        ],
      },
      {
        heading: "When converting usually makes sense",
        body: [
          "Low-income years: early retirement before Social Security and required distributions begin, a sabbatical, a business loss year, or a gap between jobs.",
          "Expecting higher rates later: large pre-tax balances that will produce big required distributions, a surviving spouse moving to the single brackets, or heirs in high brackets (most non-spouse heirs must empty inherited IRAs within 10 years).",
          "Paying the tax from non-retirement money, which effectively moves more into the tax-free account.",
          "Converting is less attractive if you're in a high bracket now and expect a lower one in retirement, need the money soon, or would have to use retirement funds to pay the tax.",
        ],
        tip: "Before converting, project your taxable income for the year. Converting just enough to stay within your current bracket, and checking the Medicare premium thresholds two years ahead, keeps the cost predictable. Conversions must be completed by December 31 to count for the year.",
      },
      {
        heading: "Side effects of the extra income",
        body: [
          "Medicare: premiums for Parts B and D rise in steps (IRMAA) when modified AGI exceeds certain thresholds, based on income from two years earlier.",
          "Social Security: more income can make more of your benefits taxable; see [how Social Security is taxed](/blogs/us-social-security-taxable).",
          "Other income-tested items: the senior deduction phase-out above $75,000 ($150,000 joint), the net investment income tax, ACA premium credits, and some state tax rules.",
        ],
      },
      {
        heading: "The five-year rules",
        body: [
          "Conversion clock: each conversion has its own five-year period (starting January 1 of the conversion year). If you're under 59½ and withdraw converted money before it ends, the 10% penalty applies to the taxable part converted.",
          "Earnings clock: for earnings to come out tax-free, you must be 59½ (or meet another exception) and have had any Roth IRA for at least five years.",
          "Roth withdrawals come out in order: contributions first, then conversions (oldest first), then earnings.",
        ],
      },
      {
        heading: "Reporting and planning",
        body: [
          "The IRA custodian issues Form 1099-R; you report the conversion on Form 1040 and Form 8606. Consider making estimated payments or increasing withholding for the extra tax, since the conversion has no automatic withholding unless you elect it. Conversions fit naturally into [year-end tax planning](/blogs/us-year-end-tax-planning-individuals).",
        ],
      },
    ],
    faq: [
      {
        question: "How is a Roth conversion taxed?",
        answer: "The pre-tax amount converted is added to your taxable income for the year and taxed at ordinary income rates. There's no 10% penalty on the conversion itself.",
      },
      {
        question: "Can I undo a Roth conversion?",
        answer: "No. Recharacterizing a Roth conversion hasn't been allowed since 2018.",
      },
      {
        question: "What is the pro-rata rule?",
        answer: "If your IRAs hold both pre-tax and after-tax money, a conversion is treated as coming proportionally from each, based on all your traditional, SEP and SIMPLE IRA balances at year-end.",
      },
      {
        question: "When is the best time to do a Roth conversion?",
        answer: "Usually in a year when your income and tax rate are lower than you expect them to be later, such as early retirement or a gap year, and when you can pay the tax from non-retirement funds.",
      },
    ],
  },
};
