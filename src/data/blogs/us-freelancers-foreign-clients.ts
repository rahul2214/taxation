import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const freelancersForeignClientsPost: BlogPost = {
  id: "80",
  slug: "us-freelancers-foreign-clients",
  title: "Paid by Foreign Clients? How US Freelancers Report and Convert Foreign Income",
  excerpt: "US freelancers owe tax on income from clients anywhere in the world, even without a 1099. How to report foreign client income, convert it to dollars, handle foreign tax withheld, and when foreign accounts trigger FBAR or Form 8938.",
  category: "Small Business",
  tags: ["Foreign Income", "Freelancers", "Currency Conversion", "Foreign Tax Credit", "FBAR", "International Clients"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-fbar-filing-guide",
    "us-feie-vs-foreign-tax-credit",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "US Freelancers with Foreign Clients: Reporting Income",
    metaDescription: "How US freelancers report income from foreign clients: no 1099, converting to dollars, foreign tax withheld, W-8 requests, and FBAR or Form 8938 rules.",
    keywords: [
      "foreign client income us freelancer",
      "how to report foreign income freelancer",
      "foreign currency conversion irs",
      "freelancer paid in foreign currency tax",
      "us freelancer international clients",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "US citizens and residents are taxed on worldwide income, so payments from foreign clients go on Schedule C like any other business income, along with self-employment tax.",
    "Foreign clients don't issue 1099s, so your own records are the only source for that income.",
    "Convert foreign currency to US dollars using the exchange rate on the day you were paid, or a consistent yearly average rate.",
    "Foreign bank or payment accounts above $10,000 in total may require an FBAR, and larger balances Form 8938.",
  ],
  sources: [
    { label: "IRS: Foreign currency and currency exchange rates", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-currency-and-currency-exchange-rates" },
    { label: "IRS: Yearly average currency exchange rates", url: "https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates" },
    { label: "IRS: Comparison of Form 8938 and FBAR requirements", url: "https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements" },
    { label: "IRS: Foreign tax credit", url: "https://www.irs.gov/individuals/international-taxpayers/foreign-tax-credit" },
  ],
  content: {
    introduction: "More US freelancers now work for clients in the UK, Europe, Canada, Australia and beyond, often paid in euros or pounds through Wise, Payoneer or a direct bank transfer. The tax rules aren't complicated, but they're easy to overlook: there's no 1099, the money may land in an account outside the US, and the amount has to be converted to dollars. Here's how to get it right.",
    sections: [
      {
        heading: "Foreign client income is taxable like any other",
        body: [
          "If you're a US citizen or resident, the US taxes your worldwide income. A payment from a client in Germany is reported exactly like a payment from a client in Texas: as gross receipts on [Schedule C](/blogs/us-schedule-c-guide) (or your business's return), with business expenses deducted and self-employment tax on the profit.",
          "Where you performed the work matters more than where the client is. Work done while you're living in the US is US-source income. If you live abroad, the [foreign earned income exclusion or foreign tax credit](/blogs/us-feie-vs-foreign-tax-credit) may apply, which our [expat guide](/blogs/us-expat-tax-guide) covers.",
          "Foreign clients don't send Form 1099-NEC. Platforms such as Upwork may report payments on a 1099-K if you pass the threshold. Either way, keep invoices and payment records for every foreign payment, because they're the only record of that income.",
        ],
      },
      {
        heading: "Converting to US dollars",
        body: [
          "All amounts on a US return must be in dollars. The IRS accepts either the exchange rate in effect on the day you received the payment, or a yearly average rate (the IRS publishes yearly averages for major currencies). Pick a method and use it consistently.",
          "If a platform converts the payment and deposits dollars, the amount invoiced, converted to dollars, is your income; platform and conversion fees are deductible business expenses. Keep the statements that show each step.",
          "If you hold foreign currency and later convert it at a different rate, the gain or loss on the currency itself can be taxable. Personal transactions have a $200 exemption per transaction, but business balances don't qualify for it, so a freelancer holding large euro balances for months may have small currency gains or losses to report.",
        ],
        tip: "Many freelancers find the yearly average rate easiest: convert each month's foreign-currency invoices at the year's IRS average rate when doing the return. If your currency moved sharply during the year, daily rates may be more accurate.",
      },
      {
        heading: "Foreign tax withheld",
        body: [
          "Some countries withhold tax on payments for services, particularly where the client's country treats the work as sourced there. Under most US tax treaties, services performed in the US by a US resident aren't taxable in the client's country, so ask the client what form they need to apply the treaty. Clients often ask US contractors for a Form W-9 or a certificate of US residency (Form 6166, requested from the IRS with Form 8802).",
          "If foreign tax is withheld and can't be refunded, you can usually claim a foreign tax credit on Form 1116, or deduct it, to avoid paying tax twice. Report the gross amount before withholding as income.",
        ],
      },
      {
        heading: "Foreign accounts: FBAR and Form 8938",
        body: [
          "FBAR: if the combined maximum value of your foreign financial accounts exceeded $10,000 at any time during the year, you must file FinCEN Form 114. A foreign bank account opened to receive client payments counts. Whether a balance held with a payment service such as Wise or Payoneer counts depends on how the account is structured and where it's held; many advisers treat non-US balances as reportable to be safe. See our [FBAR guide](/blogs/us-fbar-filing-guide).",
          "Form 8938: US residents filing single must report specified foreign financial assets above $50,000 at year-end or $75,000 at any time during the year; thresholds are higher for joint filers and people living abroad. It's filed with the tax return and overlaps with, but doesn't replace, the FBAR.",
          "Penalties for missing these forms are steep even when no tax is owed, so check them every year.",
        ],
      },
      {
        heading: "Estimated taxes and records",
        body: [
          "Foreign income has no withholding, so cover it with [quarterly estimated payments](/blogs/us-quarterly-estimated-taxes). Keep invoices in the original currency, the exchange rates used, platform statements showing fees and conversions, and any foreign tax withholding statements. Our [freelancer tax guide](/blogs/us-freelancer-tax-guide) covers the rest of the picture.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I pay US tax on income from foreign clients?",
        answer: "Yes. US citizens and residents are taxed on worldwide income. Foreign client payments are business income reported on Schedule C and subject to income and self-employment tax.",
      },
      {
        question: "What exchange rate should I use for foreign client payments?",
        answer: "Either the rate on the day you received each payment or the IRS yearly average rate for the currency, applied consistently.",
      },
      {
        question: "Do foreign clients send a 1099?",
        answer: "No. Foreign clients don't issue Forms 1099-NEC, so you must track and report the income from your own records.",
      },
      {
        question: "Do I need to file an FBAR for a foreign account used for client payments?",
        answer: "Yes, if the total maximum value of all your foreign financial accounts exceeded $10,000 at any time during the year.",
      },
    ],
  },
};
