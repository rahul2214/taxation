import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const taxLossHarvestingPost: BlogPost = {
  id: "98",
  slug: "us-tax-loss-harvesting",
  title: "Tax-Loss Harvesting: How It Works and the Wash Sale Rule",
  excerpt: "Selling investments at a loss can offset capital gains and up to $3,000 of other income each year. How tax-loss harvesting works, the 30-day wash sale rule and its traps (including IRAs and spouses), how crypto is treated, and when harvesting isn't worth it.",
  category: "Crypto & Investments",
  tags: ["Tax-Loss Harvesting", "Wash Sale Rule", "Capital Losses", "Investing", "Year-End Planning", "Crypto"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "crypto-capital-gains-tax-rules-2026",
    "us-itemized-vs-standard-deduction",
    "us-charitable-deduction-2026",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Tax-Loss Harvesting: How It Works and the Wash Sale Rule",
    metaDescription: "How tax-loss harvesting works: offsetting gains and $3,000 of income, carryforwards, the 30-day wash sale rule, the IRA trap and crypto treatment.",
    keywords: [
      "tax loss harvesting",
      "wash sale rule",
      "capital loss carryover",
      "tax loss harvesting crypto",
      "wash sale ira",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Realized capital losses offset capital gains first, then up to $3,000 of ordinary income a year ($1,500 married filing separately); the rest carries forward indefinitely.",
    "The wash sale rule disallows a loss if you buy the same or a substantially identical security within 30 days before or after the sale; the loss is added to the new shares' basis.",
    "Buying the replacement in your IRA, or your spouse buying it, can also trigger a wash sale, and the IRA case permanently loses the loss.",
    "Under current law, the wash sale rule applies to stocks and securities, not to cryptocurrency held as property.",
  ],
  sources: [
    { label: "IRS: Publication 550, Investment Income and Expenses", url: "https://www.irs.gov/publications/p550" },
    { label: "IRS: Topic no. 409, Capital gains and losses", url: "https://www.irs.gov/taxtopics/tc409" },
    { label: "IRS: Revenue Ruling 2008-5 (wash sales and IRAs)", url: "https://www.irs.gov/pub/irs-drop/rr-08-05.pdf" },
  ],
  content: {
    introduction: "Investment losses aren't pleasant, but they have a tax use. By selling investments that are below what you paid, you realize capital losses that can cancel out gains elsewhere in your portfolio and reduce your taxable income. Done well, tax-loss harvesting keeps your investment strategy intact while lowering this year's bill. Done carelessly, the wash sale rule can wipe out the benefit.",
    sections: [
      {
        heading: "How the losses are used",
        body: [
          "Capital losses first offset capital gains of the same type (short-term against short-term, long-term against long-term), then the other type. If losses exceed gains, up to $3,000 of the net loss ($1,500 married filing separately) offsets ordinary income such as wages. Anything left carries forward to future years indefinitely, keeping its short-term or long-term character.",
          "The value depends on what the loss offsets. Offsetting short-term gains, which are taxed at ordinary rates up to 37%, saves more than offsetting long-term gains taxed at 15%. Our [capital gains guide](/blogs/crypto-capital-gains-tax-rules-2026) explains the rates.",
          "Example: $20,000 of long-term gains from selling a fund, and an $8,000 unrealized loss on another holding. Harvesting the loss reduces taxable gains to $12,000, saving $1,200 at the 15% rate, plus 3.8% net investment income tax for higher earners.",
        ],
      },
      {
        heading: "The wash sale rule",
        body: [
          "If you sell a stock or security at a loss and buy the same or a substantially identical security within 30 days before or after the sale (a 61-day window), the loss is disallowed for now. It isn't lost: it's added to the cost basis of the replacement shares, and their holding period includes the old shares'.",
          "Substantially identical: shares of the same company, or options to buy them, clearly are. Two index funds tracking the same index from different providers are a gray area. Funds tracking different indexes, or a fund versus individual stocks, generally aren't.",
          "Common trap: automatic dividend reinvestment in the same fund within 30 days of a loss sale can trigger a partial wash sale.",
        ],
        tip: "A common approach is to sell the losing fund and immediately buy a similar but not substantially identical fund (for example, a different index covering the same market segment), keeping your market exposure. You can switch back after 31 days if you want.",
      },
      {
        heading: "IRAs and spouses",
        body: [
          "Buying the replacement in your IRA or Roth IRA within the window triggers a wash sale. Because the basis can't be added to an IRA holding, the loss is permanently lost; the IRS confirmed this in Revenue Ruling 2008-5.",
          "Purchases by your spouse, or by a company you control, can also trigger the rule. Coordinate across all household accounts, including automatic 401(k) or IRA contributions that buy the same fund.",
        ],
      },
      {
        heading: "Crypto",
        body: [
          "Under current law, the wash sale rule applies to stock and securities. Cryptocurrency is treated as property, not a security, for this purpose, so selling bitcoin at a loss and buying it back immediately doesn't trigger the rule. Proposals to extend it to digital assets have been made but not enacted. Economic substance doctrine still applies to transactions with no purpose beyond tax. See our [crypto tax guide](/blogs/crypto-capital-gains-tax-rules-2026).",
          "Crypto-linked securities, such as spot bitcoin ETFs, are securities and are subject to the rule.",
        ],
      },
      {
        heading: "When harvesting isn't worth it",
        body: [
          "In the 0% long-term capital gains bracket (taxable income up to $49,450 single or $98,900 joint for 2026), you might prefer to realize gains tax-free rather than offset them. Harvesting also lowers your cost basis in the replacement, which means a larger gain later; it's a deferral, though often a valuable one.",
          "Transaction costs, bid-ask spreads and tracking differences in replacement funds can eat into small benefits. And losses in tax-advantaged accounts such as IRAs and 401(k)s can't be harvested at all.",
          "Another year-end option for appreciated holdings is giving them to charity, which avoids the gain entirely; see our [charitable giving guide](/blogs/us-charitable-deduction-2026).",
        ],
      },
    ],
    faq: [
      {
        question: "How much can tax-loss harvesting offset?",
        answer: "Unlimited capital gains, plus up to $3,000 of ordinary income per year ($1,500 married filing separately). Unused losses carry forward indefinitely.",
      },
      {
        question: "What is the wash sale rule?",
        answer: "If you buy the same or a substantially identical security within 30 days before or after selling it at a loss, the loss is disallowed and added to the basis of the new shares.",
      },
      {
        question: "Does the wash sale rule apply to crypto?",
        answer: "Not under current law for cryptocurrency held directly, since it's treated as property rather than a security. It does apply to crypto ETFs and other securities.",
      },
      {
        question: "Can buying in my IRA trigger a wash sale?",
        answer: "Yes. Buying the replacement security in an IRA within the window triggers a wash sale, and the loss is permanently disallowed.",
      },
    ],
  },
};
