import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const fbarFilingGuidePost: BlogPost = {
  id: "40",
  slug: "us-fbar-filing-guide",
  title: "FBAR Filing Guide: Who Must File FinCEN Form 114, and When",
  excerpt: "If your foreign accounts added up to more than $10,000 at any point in 2026, you need to file an FBAR. Who must file, which accounts count, how to file, the deadline and the penalties, plus how to catch up if you missed years.",
  category: "IRS Updates",
  tags: ["FBAR", "FinCEN Form 114", "Foreign Bank Accounts", "US Expats", "Form 8938", "Delinquent FBAR"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-expat-tax-guide",
    "us-substantial-presence-test",
    "us-form-1040nr-nonresident-return",
  ],
  serviceSlug: "expat-tax-preparation",
  seo: {
    metaTitle: "FBAR Filing Guide: FinCEN Form 114 Threshold & Deadline",
    metaDescription: "Who must file an FBAR, the $10,000 threshold, which foreign accounts count, how to file FinCEN Form 114, the deadline, penalties and catching up.",
    keywords: [
      "fbar filing",
      "fincen 114",
      "fbar threshold $10,000",
      "fbar deadline",
      "fbar penalties",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "US persons must file an FBAR if the combined maximum balances of their foreign financial accounts exceeded $10,000 at any time during the year.",
    "It's filed online with FinCEN, not with your tax return, and is due April 15 with an automatic extension to October 15.",
    "Non-willful violations carry a penalty of up to $16,536 per report after inflation adjustment; willful violations are far higher.",
    "If you missed FBARs, file them as soon as possible: the IRS withdrew its delinquent FBAR submission procedures in July 2026, so a documented reasonable-cause statement or the streamlined procedures are now the main routes.",
  ],
  sources: [
    { label: "FinCEN: Report of Foreign Bank and Financial Accounts (FBAR)", url: "https://www.fincen.gov/report-foreign-bank-and-financial-accounts" },
    { label: "IRS: Report of Foreign Bank and Financial Accounts (FBAR)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" },
    { label: "IRS Office of Professional Responsibility: Tax practice obligations and the FBAR (2026)", url: "https://www.irs.gov/pub/opr-taxpros/issue-number-2026-25-tax-practice-obligations-and-the-report-of-foreign-bank-and-financial-accounts.pdf" },
    { label: "IRS: Streamlined filing compliance procedures", url: "https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures" },
  ],
  content: {
    introduction: "The FBAR, or Report of Foreign Bank and Financial Accounts (FinCEN Form 114), tells the US Treasury about accounts US persons hold abroad. It doesn't usually create any tax, but the penalties for not filing are among the steepest in the tax system. It catches many expats, immigrants with accounts back home and Americans who inherit or open accounts overseas.",
    sections: [
      {
        heading: "Who must file",
        body: [
          "A US person must file if they had a financial interest in, or signature authority over, at least one financial account outside the US, and the combined maximum values of all those accounts exceeded $10,000 at any time during the calendar year.",
          "US persons include US citizens wherever they live, green card holders, other US tax residents under the [substantial presence test](/blogs/us-substantial-presence-test), and US entities such as corporations, partnerships, LLCs, trusts and estates.",
          "The $10,000 test is cumulative: three accounts that each peaked at $4,000 total $12,000, so all three must be reported. Accounts are converted to dollars using the Treasury's year-end exchange rates.",
        ],
      },
      {
        heading: "Which accounts count",
        body: [
          "Bank accounts (checking, savings, fixed deposits), brokerage and securities accounts, mutual funds, cash-value life insurance and annuities, and many foreign pension and retirement accounts. Joint accounts count in full for each owner, and accounts you can sign on but don't own, such as an employer's or a parent's account, generally count too.",
          "Accounts at US branches of foreign banks aren't foreign accounts; accounts at foreign branches of US banks are. Cryptocurrency held only on a foreign exchange has not generally been reportable on the FBAR under current FinCEN guidance, though that may change, so check before you file.",
        ],
        tip: "Use each account's highest balance during the year, not the year-end balance. Monthly statements are usually enough to find it.",
      },
      {
        heading: "How and when to file",
        body: [
          "File online through FinCEN's BSA E-Filing System, separately from your tax return. You'll need each account's institution, address, account number and maximum value. There's no fee.",
          "For 2026 accounts, the FBAR is due April 15, 2027, with an automatic extension to October 15, 2027; no extension request is needed. Keep records of each account for five years.",
          "Many people also need Form 8938 with their tax return, which has higher thresholds and covers some assets the FBAR doesn't. Large gifts or inheritances from abroad have their own report; see [Form 3520](/blogs/us-form-3520-foreign-gifts). Our [US expat tax guide](/blogs/us-expat-tax-guide) explains when both apply, and our [Form 8938 vs FBAR comparison](/blogs/us-form-8938-vs-fbar) sets out the thresholds side by side.",
        ],
      },
      {
        heading: "Penalties",
        body: [
          "Non-willful violations are subject to a civil penalty of up to $10,000 adjusted for inflation, currently up to $16,536 per report, unless you show reasonable cause. Since the Supreme Court's 2023 Bittner decision, the non-willful penalty applies per report, not per account.",
          "Willful violations, such as knowingly hiding accounts, carry a penalty of up to the greater of $100,000 (adjusted for inflation, now over $165,000) or 50% of the account balance at the time of the violation, and can also lead to criminal charges.",
        ],
      },
      {
        heading: "If you've missed FBARs",
        body: [
          "Until July 2026, the IRS offered delinquent FBAR submission procedures for people who had reported all their account income but missed the FBARs. It removed those procedures from its website on July 1, 2026. If you reported and paid tax on all the income and haven't been contacted by the IRS, filing the late FBARs promptly with a documented reasonable-cause explanation is still a strong position, since FBAR penalties aren't automatic. Act before any IRS contact, when most relief options close.",
          "If income from the accounts was also left off your returns, the streamlined filing compliance procedures may apply instead: three years of amended or late returns and six years of FBARs, with a reduced or no penalty depending on where you live; see our [streamlined procedures guide](/blogs/us-streamlined-filing-procedures). Get advice before choosing a route, because the choice is hard to undo.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the FBAR threshold?",
        answer: "You must file if the combined maximum values of all your foreign financial accounts exceeded $10,000 at any time during the year, even if each account was smaller.",
      },
      {
        question: "When is the FBAR due?",
        answer: "April 15 following the calendar year, with an automatic extension to October 15. For 2026 accounts, that's April 15, 2027, extended automatically to October 15, 2027.",
      },
      {
        question: "Is the FBAR filed with my tax return?",
        answer: "No. The FBAR (FinCEN Form 114) is filed online with FinCEN through the BSA E-Filing System. Form 8938, a separate report, is filed with your tax return if you meet its thresholds.",
      },
      {
        question: "What is the penalty for not filing an FBAR?",
        answer: "Up to $16,536 per report for non-willful violations (inflation-adjusted), unless you show reasonable cause. Willful violations can be the greater of over $165,000 or 50% of the account balance, per violation.",
      },
    ],
  },
};
