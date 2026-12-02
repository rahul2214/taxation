import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form1099KOnlineSellersPost: BlogPost = {
  id: "77",
  slug: "us-1099-k-online-sellers",
  title: "Form 1099-K for Online Sellers: the $20,000 and 200-Transaction Rule",
  excerpt: "Payment apps and marketplaces send Form 1099-K when your payments pass $20,000 and 200 transactions. What triggers one, why the gross amount isn't your taxable income, how to report it, and what to do with a 1099-K for personal payments.",
  category: "Small Business",
  tags: ["Form 1099-K", "Online Sellers", "Payment Apps", "PayPal", "Etsy", "Reselling"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-1099-nec-threshold",
    "us-schedule-c-guide",
    "us-sales-tax-nexus-online-sellers",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Form 1099-K for Online Sellers: $20,000 and 200 Rule",
    metaDescription: "Form 1099-K explained: the $20,000 and 200-transaction threshold, why gross payments aren't profit, how sellers report it, and fixing personal payments.",
    keywords: [
      "1099-k threshold",
      "form 1099-k",
      "1099-k online sellers",
      "1099-k paypal venmo",
      "1099-k personal payments",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Payment apps and online marketplaces must issue Form 1099-K when a seller's payments for goods or services exceed $20,000 and 200 transactions in a year.",
    "The 2025 tax law restored that threshold after planned reductions to $600, so many casual sellers won't receive one, but all business income is taxable either way.",
    "The 1099-K reports gross payments, before fees, refunds and cost of goods; your taxable profit is usually much lower.",
    "Personal payments such as shared bills or gifts aren't income. If they appear on a 1099-K, report and back them out rather than ignoring the form.",
  ],
  sources: [
    { label: "IRS: Understanding your Form 1099-K", url: "https://www.irs.gov/businesses/understanding-your-form-1099-k" },
    { label: "IRS: What to do with Form 1099-K", url: "https://www.irs.gov/businesses/what-to-do-with-form-1099-k" },
    { label: "IRS: Instructions for Form 1099-K", url: "https://www.irs.gov/instructions/i1099k" },
  ],
  content: {
    introduction: "If you sell on Etsy, eBay or Amazon, take payments through PayPal or Venmo for goods or services, or run a small online shop, you may receive a Form 1099-K. The threshold for these forms went back and forth for several years before settling at $20,000 and 200 transactions. The form is easy to misread: it shows money that passed through the platform, not what you earned. Here's how to handle it.",
    sections: [
      {
        heading: "Who sends a 1099-K, and when",
        body: [
          "Two kinds of companies issue Form 1099-K. Payment card processors report all payment card transactions they settle for a merchant, with no minimum. Third-party settlement organizations, meaning payment apps and online marketplaces such as PayPal, Venmo business accounts, Etsy and eBay, report payments for goods and services once they exceed $20,000 and more than 200 transactions in the calendar year.",
          "The One Big Beautiful Bill Act of July 2025 restored the $20,000/200 threshold, reversing the scheduled phase-down to $600. The form for each year is due to sellers by January 31 of the following year.",
          "A platform can still send a 1099-K below the threshold, and some states require reporting at lower amounts. Receiving or not receiving the form doesn't change whether income is taxable.",
        ],
      },
      {
        heading: "Gross payments are not your profit",
        body: [
          "Box 1a shows the gross amount of payment transactions: before platform and processing fees, refunds, shipping costs you paid, and cost of the goods sold. A seller with $30,000 on a 1099-K might have $4,000 of fees and refunds and $15,000 of inventory costs, leaving $11,000 of profit.",
          "You report the gross receipts and then deduct those costs. Reconcile the 1099-K to your own sales records so the income you report is at least what the form shows, or you can explain the difference.",
          "A business that gets both a 1099-K and a [1099-NEC](/blogs/us-1099-nec-threshold) for the same payment (for example, a client who paid you through a payment app and also issued a 1099-NEC) should report the income only once and keep a note of the overlap.",
        ],
      },
      {
        heading: "How to report it",
        body: [
          "Business sellers: include the 1099-K amounts in gross receipts on [Schedule C](/blogs/us-schedule-c-guide) (or the business return), then deduct fees, refunds, cost of goods sold and other expenses. Net profit is also subject to self-employment tax.",
          "Selling personal items at a loss: if you sold your own used belongings for less than you paid, there's no taxable gain. Report the 1099-K amount and an equal offsetting adjustment as the IRS instructions describe, or report the sale on Form 8949 showing the cost, so the form is matched to your return.",
          "Selling personal items at a gain, such as collectibles or tickets resold above cost, creates a taxable capital gain reported on Form 8949 and Schedule D.",
        ],
        tip: "If you sell both personal items and business goods on the same platform, keep a list of the personal items, what you paid for them and what they sold for. It's the easiest way to separate them at tax time.",
      },
      {
        heading: "1099-K for payments that aren't income",
        body: [
          "Money from friends and family for shared rent, a split dinner bill or a gift isn't income. These should be sent as personal payments, which aren't reportable, but they sometimes get tagged as goods and services.",
          "If you get a 1099-K that includes personal payments, contact the issuer to request a corrected form. If you can't get one, report the amount and back out the personal portion with an explanation as the IRS instructions describe, rather than leaving the form off your return, which can trigger a matching notice like a [CP2000](/blogs/us-cp2000-notice).",
        ],
      },
      {
        heading: "Sales tax is a separate question",
        body: [
          "A 1099-K is about income tax. It has nothing to do with whether you owe sales tax. Marketplaces usually collect sales tax on their sales, but sales through your own site may create obligations in other states once you pass their thresholds; see our [sales tax nexus guide](/blogs/us-sales-tax-nexus-online-sellers).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the 1099-K threshold for 2026?",
        answer: "Payment apps and online marketplaces must issue a 1099-K when payments for goods and services exceed $20,000 and more than 200 transactions in the year. Payment card processors report all card transactions with no minimum.",
      },
      {
        question: "Is the amount on my 1099-K taxable income?",
        answer: "Not all of it. The form shows gross payments before fees, refunds and costs. For a business, taxable income is profit after deducting those expenses.",
      },
      {
        question: "Do I have to report income if I didn't get a 1099-K?",
        answer: "Yes. All business income is taxable whether or not a 1099-K or any other information return was issued.",
      },
      {
        question: "What if my 1099-K includes personal payments?",
        answer: "Ask the issuer for a corrected form. If that isn't possible, report the amount and subtract the personal portion as the IRS instructions describe, keeping records to support it.",
      },
    ],
  },
};
