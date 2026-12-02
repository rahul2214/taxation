import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const cryptoCapitalGainsPost: BlogPost = {
  id: "4",
  slug: "crypto-capital-gains-tax-rules-2026",
  title: "Capital Gains Tax on Stocks and Crypto: Short-Term vs Long-Term Rates (2026)",
  excerpt: "How gains on stocks, funds and cryptocurrency are taxed in 2026: short-term vs long-term rates and brackets, the 3.8% investment income tax, what counts as a taxable crypto event, Form 1099-DA reporting, cost basis methods and how losses offset gains.",
  category: "Crypto & Investments",
  tags: ["Capital Gains", "Crypto Taxes", "Stocks", "1099-DA", "Cost Basis", "Investment Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "September 28, 2026",
  readTime: "10 min read",
  imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=1200&h=675",
  trending: false,
  views: 11200,
  relatedSlugs: [
    "us-tax-loss-harvesting",
    "us-qsbs-section-1202",
    "us-cp2000-notice",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Capital Gains Tax on Stocks and Crypto: 2026 Rates",
    metaDescription: "2026 capital gains tax on stocks and crypto: short- vs long-term rates and brackets, the 3.8% NIIT, taxable crypto events, Form 1099-DA and cost basis.",
    keywords: [
      "capital gains tax 2026",
      "capital gains tax rates",
      "crypto taxes 2026",
      "IRS Form 1099-DA crypto",
      "short term vs long term capital gains",
      "crypto staking tax IRS",
      "cost basis crypto",
    ],
    publishedIso: "2026-09-28T11:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Gains on assets held one year or less are short-term and taxed at ordinary rates up to 37%; gains on assets held longer are taxed at 0%, 15% or 20%.",
    "For 2026, the 0% rate applies to taxable income up to $49,450 single and $98,900 joint, and 20% above $545,500 single and $613,700 joint.",
    "Crypto is property: selling it, swapping one coin for another and spending it are taxable events, while staking and mining rewards are ordinary income when received.",
    "Brokers report crypto sales on Form 1099-DA, with gross proceeds for 2025 and cost basis for assets acquired from 2026 onward.",
  ],
  sources: [
    { label: "IRS: Topic no. 409, Capital gains and losses", url: "https://www.irs.gov/taxtopics/tc409" },
    { label: "IRS: Digital assets", url: "https://www.irs.gov/filing/digital-assets" },
    { label: "IRS: About Form 1099-DA", url: "https://www.irs.gov/forms-pubs/about-form-1099-da" },
    { label: "Kiplinger: IRS updates capital gains tax thresholds for 2026", url: "https://www.kiplinger.com/taxes/irs-updates-capital-gains-tax-thresholds" },
  ],
  content: {
    introduction: "Whether you sell shares, a mutual fund or bitcoin, the profit is a capital gain, and how long you held the asset largely decides the tax. The difference can be large: a high earner might pay 37% on a gain from a stock held 11 months, and 20% on the same gain a month later. Crypto follows the same capital gains rules, with a few extra events that trigger tax and new broker reporting that makes mismatches easy for the IRS to spot.",
    sections: [
      {
        heading: "Short-term vs long-term",
        body: [
          "Short-term: assets held one year or less. Gains are taxed as ordinary income at your regular bracket rate, from 10% to 37%.",
          "Long-term: assets held more than one year. Gains are taxed at 0%, 15% or 20%, depending on your taxable income. The holding period starts the day after you buy and includes the day you sell.",
          "Collectibles (including art, coins and precious metals, and some precious-metal ETFs) are taxed at up to 28% when held long-term. Gain on real estate equal to past depreciation is taxed at up to 25%; see our [rental property guide](/blogs/us-rental-income-tax-schedule-e).",
        ],
      },
      {
        heading: "2026 long-term capital gains brackets",
        body: [
          "0% rate: taxable income up to $49,450 single or married filing separately, $98,900 married filing jointly, and $66,200 head of household.",
          "15% rate: above those amounts, up to $545,500 single, $613,700 married filing jointly, $306,850 married filing separately and $579,600 head of household.",
          "20% rate: above the 15% thresholds.",
          "These thresholds apply to total taxable income, with long-term gains stacked on top of ordinary income. A single filer with $40,000 of taxable wages and a $20,000 long-term gain pays 0% on the first $9,450 of the gain and 15% on the rest.",
          "Net investment income tax: an additional 3.8% applies to investment income, including capital gains, when modified AGI exceeds $200,000 single or $250,000 married filing jointly. These thresholds aren't indexed.",
        ],
      },
      {
        heading: "What triggers tax on crypto",
        body: [
          "The IRS treats cryptocurrency and other digital assets as property. Taxable events include selling crypto for dollars, trading one crypto for another (for example, swapping ETH for SOL), and paying for goods or services with crypto. Each is a sale of the coin you gave up, with gain or loss measured against its cost basis.",
          "Ordinary income events: staking rewards, mining rewards, airdrops and crypto received as payment for work are income at their fair market value when you receive them. That value becomes your basis for a later sale.",
          "Not taxable: buying crypto with dollars, moving it between your own wallets or accounts, and holding it. Gifts to others generally aren't taxable to you (though large gifts may need a gift tax return), and donating crypto to charity can avoid the gain.",
          "Every Form 1040 asks whether you received or disposed of digital assets during the year; answer it accurately.",
        ],
      },
      {
        heading: "Form 1099-DA and cost basis",
        body: [
          "Custodial brokers, including major crypto exchanges, now report digital asset sales on Form 1099-DA. For transactions in 2025, they report gross proceeds. For digital assets acquired on or after January 1, 2026 and held with the same broker, they also report cost basis.",
          "If a 1099-DA shows proceeds without basis, you must supply the basis yourself on Form 8949; otherwise the IRS may treat the whole amount as gain, leading to a [CP2000 notice](/blogs/us-cp2000-notice). Keep records of every purchase, including fees, especially for coins moved between exchanges or self-custody wallets.",
          "Starting in 2025, crypto basis must be tracked wallet by wallet or account by account, rather than across all holdings. If you don't identify specific units at sale, a first-in, first-out method applies by default. For stocks, brokers have reported basis for most shares bought since 2011.",
        ],
        tip: "Use crypto tax software or a spreadsheet that imports exchange histories and tracks basis per wallet. Reconstructing several years of trades at filing time is slow, and missing basis means overpaying tax.",
      },
      {
        heading: "Losses and planning",
        body: [
          "Capital losses offset capital gains, then up to $3,000 of other income a year ($1,500 married filing separately); the rest carries forward indefinitely. Our [tax-loss harvesting guide](/blogs/us-tax-loss-harvesting) explains how to use losses and the wash sale rule, which under current law applies to stocks and securities but not to crypto held directly.",
          "Other ways to reduce tax on gains: hold more than a year when practical, realize gains in lower-income years to use the 0% bracket, give appreciated assets to charity, and for startup founders, check whether [QSBS](/blogs/us-qsbs-section-1202) applies.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the capital gains tax rate for 2026?",
        answer: "Short-term gains are taxed at ordinary rates up to 37%. Long-term gains are taxed at 0% up to $49,450 of taxable income (single) or $98,900 (joint), 15% above that, and 20% above $545,500 (single) or $613,700 (joint).",
      },
      {
        question: "Is swapping one crypto for another taxable?",
        answer: "Yes. Trading one digital asset for another is treated as selling the first one, so you owe tax on any gain over its cost basis.",
      },
      {
        question: "How are staking rewards taxed?",
        answer: "As ordinary income at their fair market value when you receive them. When you later sell the tokens, any change in value from that point is a capital gain or loss.",
      },
      {
        question: "Does Form 1099-DA report my crypto cost basis?",
        answer: "For 2025 transactions, brokers report gross proceeds only. Cost basis reporting applies to digital assets acquired on or after January 1, 2026 and kept with the same broker.",
      },
    ],
  },
};
