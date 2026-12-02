import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form8938VsFbarPost: BlogPost = {
  id: "84",
  slug: "us-form-8938-vs-fbar",
  title: "Form 8938 vs FBAR: Thresholds and Differences",
  excerpt: "US taxpayers with money abroad may need to file the FBAR, Form 8938, or both. Who files each, the different thresholds for residents and expats, which assets each covers, deadlines and penalties, side by side.",
  category: "IRS Updates",
  tags: ["Form 8938", "FBAR", "FATCA", "Foreign Accounts", "US Expats", "Foreign Assets"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-fbar-filing-guide",
    "us-streamlined-filing-procedures",
    "us-expat-tax-guide",
  ],
  serviceSlug: "expat-tax-preparation",
  seo: {
    metaTitle: "Form 8938 vs FBAR: Thresholds and Key Differences",
    metaDescription: "Form 8938 vs FBAR compared: who files, the $10,000 and $50,000+ thresholds for residents and expats, which assets count, deadlines and penalties.",
    keywords: [
      "form 8938",
      "form 8938 vs fbar",
      "form 8938 threshold",
      "fatca form 8938",
      "do i need to file form 8938",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The FBAR (FinCEN Form 114) is required when your foreign financial accounts total more than $10,000 at any point in the year.",
    "Form 8938 (FATCA) has much higher thresholds, starting at $50,000 at year-end or $75,000 at any time for a single filer living in the US, and higher for joint filers and people living abroad.",
    "Many people must file both; filing one does not satisfy the other.",
    "The forms cover different assets: Form 8938 includes foreign stocks and partnership interests held directly; the FBAR includes accounts you only have signature authority over.",
  ],
  sources: [
    { label: "IRS: Comparison of Form 8938 and FBAR requirements", url: "https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements" },
    { label: "IRS: Summary of FATCA reporting for US taxpayers", url: "https://www.irs.gov/businesses/corporations/summary-of-fatca-reporting-for-us-taxpayers" },
    { label: "IRS: Instructions for Form 8938", url: "https://www.irs.gov/instructions/i8938" },
  ],
  content: {
    introduction: "The US asks taxpayers with foreign money to report it twice, on two different forms, to two different agencies, under two different thresholds. The FBAR goes to FinCEN under the Bank Secrecy Act. Form 8938 goes to the IRS with your tax return under FATCA. They overlap, but neither replaces the other, and the penalties for missing either are large. Here's how to tell which you need.",
    sections: [
      {
        heading: "The FBAR in brief",
        body: [
          "Who: US persons (citizens, residents, and US entities) with a financial interest in, or signature authority over, foreign financial accounts whose combined maximum value exceeded $10,000 at any time during the year.",
          "What: bank, brokerage and securities accounts, mutual funds, some insurance and pension accounts with cash value, held at financial institutions outside the US.",
          "How and when: filed electronically with FinCEN, separate from your tax return, due April 15 with an automatic extension to October 15. Our [FBAR guide](/blogs/us-fbar-filing-guide) covers the details.",
        ],
      },
      {
        heading: "Form 8938 in brief",
        body: [
          "Who: individuals (and certain domestic entities) who must file a tax return and whose specified foreign financial assets exceed the thresholds below. If you don't have to file a tax return, you don't file Form 8938.",
          "Thresholds: unmarried and living in the US, more than $50,000 on the last day of the year or more than $75,000 at any time. Married filing jointly in the US: $100,000 at year-end or $150,000 at any time. Living abroad: $200,000 at year-end or $300,000 at any time for single filers, and $400,000 or $600,000 for joint filers.",
          "How and when: attached to your Form 1040, due with the return including extensions.",
        ],
      },
      {
        heading: "Which assets each covers",
        body: [
          "Both: foreign bank and brokerage accounts, and foreign mutual funds held in accounts.",
          "Form 8938 only: foreign stocks or securities held directly (not in an account), interests in foreign partnerships, foreign-issued life insurance or annuity contracts with cash value, and interests in foreign trusts and estates in some cases.",
          "FBAR only: accounts over which you have signature authority but no financial interest, such as an employer's foreign account you can sign on.",
          "Neither: foreign real estate held directly, foreign currency or precious metals held physically, and personal property. Income from them must still be reported on your return.",
          "Foreign pensions are a common gray area; treatment depends on the type of plan and the form, so review them specifically.",
        ],
        tip: "Use the maximum value of each account during the year, converted to dollars at the Treasury year-end rate, for both forms. Keep the statements that show those maximums.",
      },
      {
        heading: "Penalties",
        body: [
          "FBAR: civil penalties for non-willful failure can reach $16,536 per report (inflation-adjusted), and willful failures far more, up to the greater of a much larger dollar amount or 50% of the account balance.",
          "Form 8938: $10,000 for failing to file, plus up to $50,000 more if the failure continues after IRS notice, and a 40% penalty on understatements of tax attributable to undisclosed assets. Not filing a required Form 8938 also keeps the statute of limitations open for the whole return.",
          "Penalties can be reduced or avoided for reasonable cause, and catch-up programs exist for people who missed filings non-willfully; see our [streamlined procedures guide](/blogs/us-streamlined-filing-procedures).",
        ],
      },
      {
        heading: "Who usually files both",
        body: [
          "A single US resident with $60,000 in a foreign bank account at year-end files both. An American living abroad with $80,000 in local accounts files the FBAR but not Form 8938, because the expat threshold is higher. A US resident with $15,000 abroad files only the FBAR.",
          "Expats should also review the other international forms that often apply; our [expat tax guide](/blogs/us-expat-tax-guide) lists them.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the Form 8938 threshold?",
        answer: "For a single filer living in the US, more than $50,000 at year-end or $75,000 at any time. It's $100,000/$150,000 for joint filers in the US, and $200,000/$300,000 (single) or $400,000/$600,000 (joint) for people living abroad.",
      },
      {
        question: "Do I need to file both Form 8938 and the FBAR?",
        answer: "Often, yes. The forms have different thresholds, recipients and asset definitions. Filing one does not satisfy the other.",
      },
      {
        question: "Is foreign real estate reported on Form 8938 or the FBAR?",
        answer: "No. Real estate held directly isn't reported on either form, though rental income and gains from it are reported on your tax return.",
      },
      {
        question: "What is the penalty for not filing Form 8938?",
        answer: "$10,000, with up to $50,000 more for continued failure after IRS notice, plus possible accuracy penalties on related underreported tax.",
      },
    ],
  },
};
