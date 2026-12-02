import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const foreignOwnedLlcForm5472Post: BlogPost = {
  id: "55",
  slug: "us-foreign-owned-llc-form-5472",
  title: "Foreign-Owned US LLC: Form 5472 and Pro Forma 1120 Filing Guide",
  excerpt: "A single-member US LLC owned by a non-US person must file Form 5472 with a pro forma Form 1120 every year, even with no income. Who files, what counts as a reportable transaction, deadlines, how to submit, and the $25,000 penalty.",
  category: "Small Business",
  tags: ["Form 5472", "Pro Forma 1120", "Foreign-Owned LLC", "Non-Resident", "Disregarded Entity", "International Tax"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-taxation-guide",
    "us-form-1040nr-nonresident-return",
    "us-itin-application-w7",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "Form 5472 for Foreign-Owned LLCs: Pro Forma 1120 Guide",
    metaDescription: "Form 5472 for a foreign-owned single-member US LLC: who files, reportable transactions, the April 15 deadline, fax or mail filing and the $25,000 penalty.",
    keywords: [
      "form 5472",
      "form 5472 foreign owned llc",
      "pro forma 1120",
      "foreign owned single member llc tax",
      "form 5472 penalty",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A US single-member LLC wholly owned by one foreign person is treated as a corporation for Form 5472 purposes and must file it with a pro forma Form 1120.",
    "The filing is required even if the LLC had no income; a capital contribution or a payment of the owner's expenses is enough to count as a reportable transaction.",
    "It's due April 15 for a calendar-year LLC, extendable to October 15 with Form 7004, and it is filed by fax or mail rather than e-filed.",
    "The penalty for a late, missing or substantially incomplete Form 5472 is $25,000 per form, per year.",
  ],
  sources: [
    { label: "IRS: Instructions for Form 5472", url: "https://www.irs.gov/instructions/i5472" },
    { label: "IRS: About Form 5472", url: "https://www.irs.gov/forms-pubs/about-form-5472" },
    { label: "IRS: About Form 7004", url: "https://www.irs.gov/forms-pubs/about-form-7004" },
  ],
  content: {
    introduction: "Forming a US LLC is easy for founders who live outside the United States, and many do it to sell to US customers, use US payment processors or open a US bank account. What often gets missed is the annual federal filing that comes with it. If the LLC has a single foreign owner, it must file Form 5472, attached to a pro forma Form 1120, every year. The form is short, but the penalty for missing it is $25,000, even in a year when the LLC earned nothing.",
    sections: [
      {
        heading: "Why a disregarded LLC files a corporate form",
        body: [
          "A single-member LLC is normally a disregarded entity: for income tax, the IRS ignores it and treats its activity as the owner's. That's why a US freelancer with an LLC simply files a Schedule C (see our [LLC taxation guide](/blogs/us-llc-taxation-guide)).",
          "Since 2017, Treasury regulations have treated a domestic disregarded entity that is wholly owned by one foreign person as a separate corporation for one narrow purpose: reporting transactions with its owner and other related parties under section 6038A. The LLC doesn't become a corporation for income tax and doesn't pay corporate tax. It just has to file the information return a foreign-owned corporation would.",
          "The rule applies when the single owner is a nonresident alien individual, a foreign corporation, a foreign partnership, or another foreign entity. A multi-member LLC taxed as a partnership is outside this rule and has its own filing (Form 1065).",
        ],
      },
      {
        heading: "What counts as a reportable transaction",
        body: [
          "Form 5472 reports money and property moving between the LLC and related parties, chiefly the foreign owner. For a foreign-owned disregarded entity, almost any movement counts, including:",
          "Capital contributions: the money the owner puts in to open the bank account or pay formation costs. Distributions: money the owner takes out. Loans in either direction. Payments of the LLC's expenses by the owner personally, or of the owner's expenses by the LLC. Sales, services, rent or royalties between the LLC and the owner or the owner's other companies.",
          "In practice, nearly every foreign-owned LLC has at least one reportable transaction in its first year, because forming it and funding the bank account are themselves transactions with the owner. That's why the common advice is to assume the filing is required every year the LLC exists.",
        ],
        tip: "Keep a simple ledger of every transfer between you and the LLC, with dates and amounts. Form 5472 asks for totals by type, and rebuilding them from bank statements at the deadline is where errors creep in.",
      },
      {
        heading: "What the pro forma 1120 looks like",
        body: [
          "Form 5472 can't be filed alone. It's attached to a Form 1120 that serves only as a cover sheet. You complete the entity's name, address and EIN, the relevant parts of page 1 described in the Form 5472 instructions, and write \"Foreign-owned U.S. DE\" across the top. No income or tax is calculated on it.",
          "Form 5472 itself identifies the reporting LLC, the foreign owner (including country and, where available, a US or foreign tax identification number) and the totals of each type of related-party transaction during the year.",
          "The LLC needs an EIN to file. If the owner is an individual without a US tax ID, the EIN application is made with a responsible party listed as foreign; owners who also have US filing obligations may need an [ITIN](/blogs/us-itin-application-w7).",
        ],
      },
      {
        heading: "Deadlines and extension",
        body: [
          "The form is due on the due date of the pro forma 1120, which for a calendar-year foreign-owned disregarded entity is April 15 of the following year. For the 2026 year, that's April 15, 2027.",
          "Filing Form 7004 by April 15 extends the deadline six months, to October 15. The extension has to be filed by the original due date to count.",
          "This is a different deadline from a regular C corporation's calendar (also April 15 for calendar-year corporations) and from any state annual report the LLC owes. See our [business tax deadlines guide](/blogs/us-business-tax-deadlines) for the full calendar.",
        ],
      },
      {
        heading: "How to submit it",
        body: [
          "Foreign-owned disregarded entities can't e-file the pro forma 1120 and Form 5472 through the normal corporate e-file system. They're submitted on paper by mail or by fax, to the address or fax number given in the current Form 5472 instructions. The instructions set out a specific destination for these filings, separate from the usual Form 1120 address.",
          "Keep proof of submission: a fax confirmation page or a mailing receipt. If the IRS later says the form wasn't received, that proof is your strongest evidence.",
        ],
      },
      {
        heading: "The $25,000 penalty and missed years",
        body: [
          "Failing to file a timely, complete Form 5472 carries a $25,000 penalty per form, per year. If the failure continues more than 90 days after an IRS notice, an additional $25,000 can be charged for each 30-day period, with no maximum. Failing to keep the required records is penalized the same way.",
          "If you've missed years, file the late forms as soon as you can. Include a reasonable-cause statement explaining why the forms were late and what you've done to comply. Penalty relief isn't automatic, but voluntary filing before the IRS contacts you, with a credible explanation, puts you in a far better position than waiting.",
          "If you've already received a penalty notice, respond within the deadline on the notice. Our [IRS letter guide](/blogs/us-irs-letter-guide) explains how to read it.",
        ],
      },
      {
        heading: "Other US filings to check",
        body: [
          "Form 5472 is an information return. Whether the foreign owner also owes US income tax depends on whether the LLC's income is effectively connected with a US trade or business. If it is, the owner may need to file [Form 1040-NR](/blogs/us-form-1040nr-nonresident-return) (or a corporate owner a Form 1120-F).",
          "Many online businesses run by owners outside the US, with no US office or employees, have no US income tax liability, but that's a fact-specific question worth confirming. States can also have their own requirements, such as annual reports and franchise taxes; see our guide to [LLC annual fees by state](/blogs/us-llc-annual-fees-by-state).",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to file Form 5472 if my LLC had no income?",
        answer: "Usually yes. The requirement is triggered by reportable transactions with the foreign owner, not by income. Funding the LLC's bank account or paying its formation costs is a reportable transaction.",
      },
      {
        question: "When is Form 5472 due for a foreign-owned LLC?",
        answer: "April 15 after the end of a calendar tax year, filed with a pro forma Form 1120. Form 7004 filed by April 15 extends it to October 15.",
      },
      {
        question: "Can Form 5472 be e-filed?",
        answer: "Not for a foreign-owned disregarded entity using a pro forma 1120. It's submitted by fax or mail to the destination listed in the current Form 5472 instructions.",
      },
      {
        question: "What is the penalty for not filing Form 5472?",
        answer: "$25,000 per form for each year it's late, missing or substantially incomplete, with further $25,000 penalties if the failure continues more than 90 days after an IRS notice.",
      },
      {
        question: "Does a foreign-owned LLC pay US income tax?",
        answer: "Not automatically. The pro forma 1120 doesn't calculate any tax. The owner owes US income tax only on income connected with a US trade or business, which depends on the facts.",
      },
    ],
  },
};
