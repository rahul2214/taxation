import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const closingABusinessTaxesPost: BlogPost = {
  id: "119",
  slug: "us-closing-a-business-taxes",
  title: "Closing a Business: Final Tax Returns and IRS Steps",
  excerpt: "Shutting down a business takes more than stopping work. The final federal returns for each entity type, final payroll filings, what happens to assets and debts, closing the IRS account and state registrations, and how to avoid fees and penalties after you've closed.",
  category: "Small Business",
  tags: ["Closing a Business", "Final Return", "Dissolution", "Form 966", "Payroll", "Business Exit"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-selling-a-business-taxes",
    "us-llc-annual-fees-by-state",
    "us-form-941-vs-940",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Closing a Business: Final Tax Returns and IRS Steps",
    metaDescription: "How to close a business for tax purposes: final returns by entity, Form 966, final payroll filings, assets and debts, and closing IRS and state accounts.",
    keywords: [
      "closing a business irs",
      "final tax return business",
      "how to close an llc taxes",
      "form 966",
      "close ein account",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Every entity files a final federal return for its last year, marked as final, and pays any tax owed.",
    "Corporations that adopt a plan of dissolution file Form 966 within 30 days.",
    "Employers file final payroll returns, issue final W-2s and report any final payments to contractors.",
    "Dissolve the entity with the state and close state tax accounts, or annual fees and franchise taxes keep accruing.",
  ],
  sources: [
    { label: "IRS: Closing a business", url: "https://www.irs.gov/businesses/small-businesses-self-employed/closing-a-business" },
    { label: "IRS: About Form 966, Corporate Dissolution or Liquidation", url: "https://www.irs.gov/forms-pubs/about-form-966" },
    { label: "IRS: Canceling an EIN, closing your account", url: "https://www.irs.gov/businesses/small-businesses-self-employed/canceling-an-ein-closing-your-account" },
  ],
  content: {
    introduction: "Whether a business is being wound down after a sale, a retirement or a venture that didn't work out, the tax side needs a clean ending. The IRS and states expect final returns, and an LLC or corporation left registered with the state can keep generating annual fees, penalties and notices for years. A short checklist avoids most of that.",
    sections: [
      {
        heading: "Final federal income tax returns",
        body: [
          "Sole proprietors: file Schedule C with your Form 1040 for the year you closed, along with Schedule SE. Report the sale or disposal of business assets on Form 4797.",
          "Partnerships and multi-member LLCs: file a final Form 1065 and final K-1s, checking the final return box. The return is due by the 15th day of the third month after the end of the partnership's final tax year.",
          "S corporations: file a final Form 1120-S with final K-1s, checking the final return box.",
          "C corporations: file a final Form 1120, checking the final return box. Corporations also file Form 966 within 30 days of adopting a resolution or plan to dissolve or liquidate.",
          "A business's tax year ends when it stops operating, so the final return can be due earlier than the usual calendar deadline.",
        ],
      },
      {
        heading: "Payroll and contractor filings",
        body: [
          "Pay final wages and deposit all payroll taxes. File the final [Form 941](/blogs/us-form-941-vs-940) for the last quarter you paid wages, checking the box that you've stopped paying wages, with the final wage date. File a final Form 940.",
          "Give employees their W-2s (generally by the due date of the final 941) and file them with the Social Security Administration.",
          "Issue Forms 1099-NEC for contractors paid $2,000 or more in the final year, and file other information returns as needed.",
          "State: file final unemployment and withholding returns and close the accounts. Many states also require final sales tax returns.",
        ],
      },
      {
        heading: "Assets, debts and owners",
        body: [
          "Selling assets: report gain or loss on each asset; depreciation recapture on equipment is taxed as ordinary income. If you're selling the whole business, see our guide to [how a business sale is taxed](/blogs/us-selling-a-business-taxes).",
          "Distributing assets to owners: a C corporation distributing property in liquidation is treated as selling it at fair value, and shareholders are taxed on the liquidating distribution. Partnerships and S corporations have their own rules, and S corporations recognize gain on distributed appreciated property.",
          "Canceled debt: if lenders forgive business debts, the forgiven amount is generally income unless an exclusion such as insolvency applies (reported on Form 982).",
          "Losses: a final-year loss, unused capital losses and unamortized startup costs may be deductible on the final return or pass to owners.",
        ],
        tip: "Before dissolving, check whether the business has unclaimed refunds, overpaid estimated taxes or credits on account with the IRS or state. They're much easier to recover while the business accounts are still open.",
      },
      {
        heading: "Closing the IRS account",
        body: [
          "An EIN is never reassigned, but the IRS can close the business account once all returns are filed and taxes paid. Send a letter with the business's legal name, EIN, address and the reason for closing, and include a copy of the EIN assignment notice if you have it.",
          "Keep business records for at least the normal retention periods: three years for most income tax records, four years for employment tax records, and longer for asset records.",
        ],
      },
      {
        heading: "State dissolution",
        body: [
          "File articles of dissolution or a certificate of cancellation with the state where the entity was formed, and withdraw any foreign registrations in other states. Many states require tax clearance first.",
          "Until you do, states keep expecting annual reports and franchise taxes; California, for example, keeps charging its $800 annual tax until an LLC or corporation is formally canceled. See [LLC annual fees by state](/blogs/us-llc-annual-fees-by-state).",
          "Cancel licenses, permits and sales tax registrations, and notify your bank and insurers.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to file a final tax return when closing a business?",
        answer: "Yes. Each entity files a final federal return for its last year (Schedule C for sole proprietors, Form 1065, 1120-S or 1120 for others), marked as final, plus final payroll returns if it had employees.",
      },
      {
        question: "What is Form 966?",
        answer: "The form a corporation files within 30 days of adopting a resolution or plan to dissolve or liquidate.",
      },
      {
        question: "How do I close my EIN?",
        answer: "After all returns are filed and taxes paid, send the IRS a letter with the business name, EIN, address and reason for closing. The EIN itself is never reused.",
      },
      {
        question: "What happens if I don't dissolve my LLC with the state?",
        answer: "The state may keep charging annual fees and franchise taxes, add penalties, and eventually administratively dissolve the entity, but liabilities can continue to accrue until then.",
      },
    ],
  },
};
